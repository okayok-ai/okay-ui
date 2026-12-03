import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { loader } from "fumadocs-core/source"
import { describe, expect, it } from "vitest"

import { docsI18n } from "@/lib/i18n/docs-i18n"
import { uniqueSlugParams } from "@/lib/i18n/docs-params"
import { getMessages, translate } from "@/lib/i18n/messages"
import { getPagesFromFolder, pageTreeId } from "@/lib/page-tree"

const here = path.dirname(fileURLToPath(import.meta.url))
const docsDir = path.resolve(here, "../../content/docs")
const generatedSource = path.resolve(here, "../../.source/server.ts")

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value)
}

function readTitle(markdown: string) {
  if (!markdown.startsWith("---")) {
    return undefined
  }
  const end = markdown.indexOf("\n---", 3)
  if (end === -1) {
    return undefined
  }
  const match = markdown.slice(3, end).match(/^title:\s*(.+)\s*$/m)
  const raw = match?.[1]?.trim()
  if (!raw) {
    return undefined
  }
  if (
    (raw.startsWith('"') && raw.endsWith('"')) ||
    (raw.startsWith("'") && raw.endsWith("'"))
  ) {
    return raw.slice(1, -1)
  }
  return raw
}

function readPages(value: unknown) {
  if (!Array.isArray(value)) {
    return undefined
  }
  const pages: string[] = []
  for (const item of value) {
    if (typeof item === "string") {
      pages.push(item)
    }
  }
  return pages
}

function readMeta(value: unknown) {
  if (!isRecord(value)) {
    return {}
  }
  const title = value.title
  const root = value.root
  return {
    title: typeof title === "string" ? title : undefined,
    description:
      typeof value.description === "string" ? value.description : undefined,
    root: typeof root === "boolean" ? root : undefined,
    pages: readPages(value.pages),
  }
}

function walk(dir: string): string[] {
  const files: string[] = []
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      files.push(...walk(full))
      continue
    }
    if (entry.isFile()) {
      files.push(full)
    }
  }
  return files
}

/** Same i18n config as the app loader, fed by the docs directory on disk. */
function loadDocsFromDisk() {
  const files = walk(docsDir).flatMap((file) => {
    const relative = path.relative(docsDir, file).split(path.sep).join("/")
    if (relative.endsWith(".mdx")) {
      return [
        {
          type: "page" as const,
          path: relative,
          data: {
            title: readTitle(fs.readFileSync(file, "utf8")),
          },
        },
      ]
    }
    if (relative.endsWith("/meta.json") || relative === "meta.json") {
      const parsed: unknown = JSON.parse(fs.readFileSync(file, "utf8"))
      return [
        {
          type: "meta" as const,
          path: relative,
          data: readMeta(parsed),
        },
      ]
    }
    return []
  })

  return loader({
    baseUrl: "/docs",
    i18n: docsI18n,
    source: { files },
  })
}

const docs = loadDocsFromDisk()

describe("docs locale loader", () => {
  it("reads Chinese docs for zh and keeps /docs URLs", () => {
    const intro = docs.getPage([], "zh")
    const installation = docs.getPage(["installation"], "zh")
    const button = docs.getPage(["components", "base", "button"], "zh")

    expect(intro?.locale).toBe("zh")
    expect(intro?.data.title).toBe("介绍")
    expect(intro?.url).toBe("/docs")
    expect(installation?.data.title).toBe("安装")
    expect(installation?.url).toBe("/docs/installation")
    expect(button?.data.title).toBe("按钮")
    expect(button?.url).toBe("/docs/components/base/button")
    expect(button?.url.startsWith("/zh")).toBe(false)
    expect(
      docs.getPage(["components", "base", "dialog"], "zh")?.data.title
    ).toBe("对话框")
    expect(
      docs.getPage(["components", "base", "accordion"], "zh")?.data.title
    ).toBe("手风琴")
    expect(
      docs.getPage(["components", "radix", "dialog"], "zh")?.data.title
    ).toBe("对话框")
    expect(
      docs.getPage(["components", "aria", "button"], "zh")?.data.title
    ).toBe("按钮")
    expect(docs.getPage(["ai-elements", "base", "chat"], "zh")?.data.title).toBe(
      "对话"
    )
  })

  it("keeps the English tree on the same URLs", () => {
    const intro = docs.getPage([], "en")
    const button = docs.getPage(["components", "base", "button"], "en")
    expect(intro?.locale).toBe("en")
    expect(intro?.data.title).toBe("Introduction")
    expect(intro?.url).toBe("/docs")
    expect(button?.data.title).toBe("Button")
  })

  it("selects the Chinese components folder after the locale id prefix", () => {
    const tree = docs.getPageTree("zh")
    const components = tree.children.find(
      (node) => pageTreeId(node.$id) === "components"
    )
    expect(components?.type).toBe("folder")
    if (components?.type !== "folder") {
      return
    }
    expect(components.name).toBe("组件")
    const pages = getPagesFromFolder(components, "base")
    expect(
      pages.some((page) => page.url === "/docs/components/base/button")
    ).toBe(true)
    expect(pageTreeId(components.$id)).toBe("components")
    expect(pages.find((page) => page.url.endsWith("/button"))?.name).toBe(
      "按钮"
    )

    const aiElements = tree.children.find(
      (node) => pageTreeId(node.$id) === "ai-elements"
    )
    expect(aiElements?.type).toBe("folder")
    if (aiElements?.type === "folder") {
      expect(aiElements.name).toBe("AI 元素")
      const aiPages = getPagesFromFolder(aiElements, "base")
      expect(
        aiPages.some((page) => page.url === "/docs/ai-elements/base/chat")
      ).toBe(true)
    }
  })

  it("collapses locale copies into one static path", () => {
    const params = uniqueSlugParams([
      { slugs: ["installation"] },
      { slugs: ["installation"] },
      { slugs: [] },
    ])
    expect(params).toEqual([{ slug: ["installation"] }, { slug: [] }])
  })

  it("includes the Chinese mirror in the generated fumadocs source", () => {
    const source = fs.readFileSync(generatedSource, "utf8")
    expect(source).toContain("content/docs/zh/(root)/index.mdx")
    expect(source).toContain("content/docs/zh/installation/index.mdx")
  })
})

describe("interface copy", () => {
  it("translates the homepage and docs chrome that were still English", () => {
    const zh = getMessages("zh")
    const en = getMessages("en")
    const keys = [
      "home.title",
      "home.description",
      "home.dashboardAlt",
      "docs.deployTitle",
      "docs.deployTrusted",
      "docs.deployBody",
      "docs.changelogDescription",
      "docs.moreUpdates",
      "common.previous",
      "common.next",
    ]

    for (const key of keys) {
      const chinese = translate(zh, key)
      expect(chinese).not.toBe(key)
      expect(chinese).not.toBe(translate(en, key))
    }

    expect(translate(zh, "examples.editProfile")).toBe("编辑资料")
    expect(translate(en, "examples.editProfile")).toBe("Edit profile")
    expect(translate(zh, "examples.cancel")).toBe("取消")
    expect(translate(en, "examples.cancel")).toBe("Cancel")
    expect(translate(zh, "examples.saveChanges")).toBe("保存更改")
    expect(translate(en, "examples.saveChanges")).toBe("Save changes")
    expect(translate(zh, "examples.name")).toBe("姓名")
    expect(translate(en, "examples.username")).toBe("Username")

    expect(translate(zh, "home.title")).toBe("你的设计系统的基础")
    expect(translate(zh, "docs.moreUpdates")).toBe("更多更新")
  })
})
