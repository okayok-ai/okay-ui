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

import { type Locale } from "@/lib/i18n/locales"
import { getMessages, translate } from "@/lib/i18n/messages"
import { BASES } from "@/registry/bases"

/** 代码块里的示例句子跟当前语言走，并去掉翻译调用。 */
function restoreExampleCopy(code: string, locale: Locale) {
  const messages = getMessages(locale)
  code = code.replace(
    /(=)?\{t\("(examples\.[^"]+)"\)\}/g,
    (match, equals: string | undefined, key: string) => {
      const text = translate(messages, key)
      if (text === key) {
        return match
      }
      if (equals) {
        const escaped = text.replaceAll("\\", "\\\\").replaceAll('"', '\\"')
        return `="${escaped}"`
      }
      return text
    }
  )
  code = code.replace(
    /^import \{ useTranslations \} from "@\/lib\/i18n\/use-translations"\n+/,
    ""
  )
  code = code.replace(/^[ \t]*const \{ t \} = useTranslations\(\)\n/gm, "")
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
