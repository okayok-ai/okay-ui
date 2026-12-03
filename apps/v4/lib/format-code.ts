import { promises as fsPromises } from "fs"
import path from "path"
import {
  createStyleMap,
  transformIcons,
  transformMenu,
  transformRender,
  transformStyle,
} from "shadcn/utils"
import { Project, ScriptKind, type SourceFile } from "ts-morph"

import { lookupCopy } from "@/lib/i18n/copy-keys"
import { type Locale } from "@/lib/i18n/locales"
import { getMessages, translate } from "@/lib/i18n/messages"
import { BASES } from "@/registry/bases"

type TranslateFn = (key: string, fallback?: string) => string

function skipSpace(code: string, index: number) {
  let cursor = index
  while (cursor < code.length && /\s/.test(code[cursor])) cursor += 1
  return cursor
}

function skipSpaceBack(code: string, index: number) {
  let cursor = index
  while (cursor >= 0 && /\s/.test(code[cursor])) cursor -= 1
  return cursor
}

function isWord(code: string, index: number, name: string) {
  if (!code.startsWith(name, index)) return false
  const before = code[index - 1]
  const after = code[index + name.length]
  if (before && /[A-Za-z0-9_]/.test(before)) return false
  if (after && /[A-Za-z0-9_]/.test(after)) return false
  return true
}

function readQuoted(code: string, index: number) {
  const quote = code[index]
  if (quote !== '"' && quote !== "'") return null
  let value = ""
  let cursor = index + 1
  while (cursor < code.length) {
    if (code[cursor] === "\\") {
      value += code[cursor + 1] ?? ""
      cursor += 2
      continue
    }
    if (code[cursor] === quote) return { value, end: cursor + 1 }
    value += code[cursor]
    cursor += 1
  }
  return null
}

/** 从开括号起读到配对的闭括号，字符串里的括号不算。 */
function endOfCall(code: string, openParen: number) {
  let depth = 0
  let cursor = openParen
  while (cursor < code.length) {
    const char = code[cursor]
    if (char === '"' || char === "'" || char === "`") {
      cursor += 1
      while (cursor < code.length) {
        if (code[cursor] === "\\") {
          cursor += 2
          continue
        }
        if (code[cursor] === char) {
          cursor += 1
          break
        }
        cursor += 1
      }
      continue
    }
    if (char === "(" || char === "{" || char === "[") depth += 1
    else if (char === ")" || char === "}" || char === "]") {
      depth -= 1
      if (depth === 0) return cursor + 1
    }
    cursor += 1
  }
  return null
}

function readNamedStringCall(code: string, index: number, name: string) {
  if (!isWord(code, index, name)) return null
  let cursor = skipSpace(code, index + name.length)
  if (code[cursor] !== "(") return null
  cursor = skipSpace(code, cursor + 1)
  const quoted = readQuoted(code, cursor)
  if (!quoted) return null
  cursor = skipSpace(code, quoted.end)
  if (code[cursor] !== ")") return null
  return { value: quoted.value, end: cursor + 1 }
}

function escapeText(text: string) {
  return text
    .replaceAll("\\", "\\\\")
    .replaceAll('"', '\\"')
    .replaceAll("\n", "\\n")
}

function renderCopy(text: string, mode: "jsx" | "attr" | "expr") {
  const escaped = escapeText(text)
  if (mode === "attr") return `="${escaped}"`
  if (mode === "expr") return `"${escaped}"`
  if (/[{}<]/.test(text) || text.includes("\n")) return `{"${escaped}"}`
  return text
}

function sentenceAt(code: string, index: number, t: TranslateFn) {
  const copied =
    readNamedStringCall(code, index, "copyText") ??
    readNamedStringCall(code, index, "lookupCopy")
  if (copied) return { text: lookupCopy(copied.value, t), end: copied.end }
  const keyed = readNamedStringCall(code, index, "t")
  if (!keyed) return null
  const text = t(keyed.value)
  if (text === keyed.value) return null
  return { text, end: keyed.end }
}

/** 代码块里的示例句子跟当前语言走，并去掉翻译调用。键名不参与匹配。 */
function restoreExampleCopy(code: string, locale: Locale) {
  const t: TranslateFn = (key, fallback) =>
    translate(getMessages(locale), key, fallback)
  let cursor = 0
  let next = ""
  while (cursor < code.length) {
    const at = code.indexOf("fillMessage(", cursor)
    if (at < 0 || !isWord(code, at, "fillMessage")) {
      next += at < 0 ? code.slice(cursor) : code.slice(cursor, at + 1)
      if (at < 0) break
      cursor = at + 1
      continue
    }
    const open = code.indexOf("(", at)
    const inner = sentenceAt(code, skipSpace(code, open + 1), t)
    const end = endOfCall(code, open)
    if (!inner || end == null) {
      next += code.slice(cursor, at + 1)
      cursor = at + 1
      continue
    }
    const before = skipSpaceBack(code, at - 1)
    const after = skipSpace(code, end)
    let start = at
    let stop = end
    let mode: "jsx" | "attr" | "expr" = "expr"
    if (code[before] === "{") {
      if (code[after] === "}") {
        start = before
        stop = after + 1
        mode = "jsx"
      }
    } else if (code[before] === "=") {
      start = before
      mode = "attr"
    }
    next += code.slice(cursor, start) + renderCopy(inner.text, mode)
    cursor = stop
  }
  code = next
  code = code.replace(/=\{t\("([^"]+)"\)\}/g, (match, key: string) => {
    const text = t(key)
    if (text === key) return match
    return renderCopy(text, "attr")
  })
  code = code.replace(/\{t\("([^"]+)"\)\}/g, (match, key: string) => {
    const text = t(key)
    if (text === key) return match
    return renderCopy(text, "jsx")
  })
  code = code.replace(/\bt\("([^"]+)"\)/g, (match, key: string) => {
    const text = t(key)
    if (text === key) return match
    return renderCopy(text, "expr")
  })
  if (!code.includes("fillMessage(")) {
    code = code.replace(
      /^import \{ fillMessage \} from "@\/lib\/i18n\/messages"\n/,
      ""
    )
  }
  if (!/\bt\(/.test(code)) {
    code = code.replace(
      /^import \{ useTranslations \} from "@\/lib\/i18n\/use-translations"\n+/,
      ""
    )
    code = code.replace(/^[ \t]*const \{ t \} = useTranslations\(\)\n/gm, "")
  }
  if (!/\buse[A-Z]\w*\s*\(/.test(code) && !/\bReact\.use[A-Z]/.test(code)) {
    code = code.replace(/^"use client"\n+/, "")
  }
  return code
}

function getStyleFromStyleName(styleName: string) {
  const base = BASES.find((base) => styleName.startsWith(`${base.name}-`))
  return base ? styleName.slice(base.name.length + 1) : styleName
}

function buildDisplayConfig(styleName: string) {
  return {
    $schema: "https://ui.shadcn.com/schema.json",
    style: styleName,
    rsc: true,
    tsx: true,
    tailwind: {
      config: "",
      css: "",
      baseColor: "neutral",
      cssVariables: true,
      prefix: "",
    },
    iconLibrary: "lucide",
    aliases: {
      components: "@/components",
      utils: "@/lib/utils",
      ui: "@/components/ui",
      lib: "@/lib",
      hooks: "@/hooks",
    },
    resolvedPaths: {
      cwd: "/",
      tailwindConfig: "",
      tailwindCss: "",
      utils: "@/lib/utils",
      components: "@/components",
      lib: "@/lib",
      hooks: "@/hooks",
      ui: "@/components/ui",
    },
  }
}

type DisplayTransformer = (opts: {
  filename: string
  raw: string
  sourceFile: SourceFile
  config: ReturnType<typeof buildDisplayConfig>
}) => Promise<unknown>

const styleMapCache = new Map<string, Record<string, string>>()

async function getStyleMap(styleName: string) {
  const style = getStyleFromStyleName(styleName)

  if (styleMapCache.has(style)) {
    return styleMapCache.get(style)!
  }

  try {
    const cssPath = path.join(
      process.cwd(),
      `registry/styles/style-${style}.css`
    )
    const css = await fsPromises.readFile(cssPath, "utf-8")
    const styleMap = createStyleMap(css)
    styleMapCache.set(style, styleMap)
    return styleMap
  } catch {
    return {}
  }
}

export async function formatCode(
  code: string,
  styleName: string,
  locale: Locale = "en"
) {
  code = restoreExampleCopy(code, locale)
  code = code.replaceAll(`@/registry/${styleName}/`, "@/components/")

  // Always rewrite the legacy tree so src-based sources render clean imports
  // regardless of the styleName in play.
  code = code.replaceAll("@/registry/new-york-v4/", "@/components/")

  for (const base of BASES) {
    code = code.replaceAll(`@/registry/bases/${base.name}/hooks/`, "@/hooks/")
    code = code.replaceAll(`@/registry/bases/${base.name}/lib/`, "@/lib/")
    code = code.replaceAll(`@/registry/bases/${base.name}/`, "@/components/")
    code = code.replaceAll(
      `@/examples/${base.name}/ui-rtl/`,
      "@/components/ui/"
    )
    code = code.replaceAll(`@/examples/${base.name}/ui/`, "@/components/ui/")
    code = code.replaceAll(`@/examples/${base.name}/lib/`, "@/lib/")
    code = code.replaceAll(`@/examples/${base.name}/hooks/`, "@/hooks/")
  }

  code = code.replace(
    /@\/styles\/([\w-]+)\/(ui-rtl|ui)\/([\w-]+)/g,
    (match, _styleName, type, component) => {
      if (type === "ui" || type === "ui-rtl") {
        return `@/components/ui/${component}`
      }

      return match
    }
  )

  code = code.replaceAll("export default", "export")

  try {
    const styleMap = await getStyleMap(styleName)
    const transformed = await transformStyle(code, { styleMap })
    const config = buildDisplayConfig(styleName)
    const project = new Project({ compilerOptions: {} })
    const sourceFile = project.createSourceFile("component.tsx", transformed, {
      scriptKind: ScriptKind.TSX,
    })

    const transformers: DisplayTransformer[] = [
      transformIcons as DisplayTransformer,
      transformMenu as DisplayTransformer,
      transformRender as DisplayTransformer,
    ]
    for (const transformer of transformers) {
      await transformer({
        filename: "component.tsx",
        raw: transformed,
        sourceFile,
        config,
      })
    }

    return sourceFile.getText()
  } catch (error) {
    console.error("Transform failed:", error)
    return code
  }
}
