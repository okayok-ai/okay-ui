import { isLocale } from "@/lib/i18n/locales"
import type { source } from "@/lib/source"

/** Page tree for one locale. `source.pageTree` is a locale map once i18n is on. */
export type DocsPageTree = ReturnType<typeof source.getPageTree>
export type PageTreeNode = DocsPageTree["children"][number]
export type PageTreeFolder = Extract<PageTreeNode, { type: "folder" }>
export type PageTreePage = Extract<PageTreeNode, { type: "page" }>

/**
 * Folder ids are prefixed with the active locale, for example `zh:components`.
 * Comparisons use the path after that prefix.
 */
export function pageTreeId(id: string | undefined) {
  if (!id) {
    return ""
  }
  const splitAt = id.indexOf(":")
  if (splitAt === -1) {
    return id
  }
  const head = id.slice(0, splitAt)
  if (!isLocale(head)) {
    return id
  }
  return id.slice(splitAt + 1)
}

// Recursively find all pages in a folder tree.
export function getAllPagesFromFolder(folder: PageTreeFolder): PageTreePage[] {
  const pages: PageTreePage[] = []

  for (const child of folder.children) {
    if (child.type === "page") {
      pages.push(child)
    } else if (child.type === "folder") {
      pages.push(...getAllPagesFromFolder(child))
    }
  }

  return pages
}

// Get the pages from a folder, handling nested base folders (radix/base).
export function getPagesFromFolder(
  folder: PageTreeFolder,
  currentBase: string
): PageTreePage[] {
  // For the components and AI Elements folders, find the base subfolder.
  const folderId = pageTreeId(folder.$id)
  if (
    folderId === "components" ||
    folder.name === "Components" ||
    folderId === "ai-elements" ||
    folder.name === "AI Elements" ||
    folder.name === "AI 元素"
  ) {
    for (const child of folder.children) {
      if (child.type === "folder") {
        const childId = pageTreeId(child.$id)
        // Match by id or by name.
        const isRadix = childId === "radix" || child.name === "Radix UI"
        const isBase = childId === "base" || child.name === "Base UI"
        const isReactAria = childId === "aria" || child.name === "React Aria"

        if (
          (currentBase === "radix" && isRadix) ||
          (currentBase === "base" && isBase) ||
          (currentBase === "aria" && isReactAria)
        ) {
          return withAiElementsIntroduction(
            folder,
            child.children.filter((c): c is PageTreePage => c.type === "page")
          )
        }
      }
    }

    // Fallback: return all pages from nested folders.
    return withAiElementsIntroduction(
      folder,
      getAllPagesFromFolder(folder).filter(
        (page) =>
          !page.url.endsWith("/components") &&
          !page.url.endsWith("/ai-elements")
      )
    )
  }

  // For other folders, return direct page children.
  return folder.children.filter(
    (child): child is PageTreePage => child.type === "page"
  )
}

function withAiElementsIntroduction(
  folder: PageTreeFolder,
  pages: PageTreePage[]
): PageTreePage[] {
  if (
    pageTreeId(folder.$id) !== "ai-elements" &&
    folder.name !== "AI Elements" &&
    folder.name !== "AI 元素"
  ) {
    return pages
  }

  const index = folder.children.find(
    (child): child is PageTreePage =>
      child.type === "page" && child.url === "/docs/ai-elements"
  )

  if (!index) {
    return pages
  }

  return [{ ...index, name: "Introduction" }, ...pages]
}

// Get current base (radix, base, or aria) from pathname.
export function getCurrentBase(pathname: string): string {
  const baseMatch = pathname.match(
    /\/docs\/(?:components|ai-elements)\/(radix|base|aria)\//
  )
  return baseMatch ? baseMatch[1] : "base" // Default to base.
}
