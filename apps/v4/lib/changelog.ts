import fs from "fs"
import path from "path"
import fm from "front-matter"

import { DOCS_SOURCE_LANGUAGE, docsI18n } from "@/lib/i18n/docs-i18n"
import { type Locale } from "@/lib/i18n/locales"
import { source } from "@/lib/source"

export type ChangelogPageData = {
  title: string
  description?: string
}

export type ChangelogPage = ReturnType<typeof source.getPages>[number] & {
  date: Date | null
}

/** Changelog file for a locale. English stays at the docs root; other locales use a directory. */
function changelogFilePath(slugs: string[], locale: Locale) {
  const name = slugs[slugs.length - 1]
  if (!name) {
    return null
  }
  const prefix = locale === DOCS_SOURCE_LANGUAGE ? [] : [locale]
  return path.join(
    process.cwd(),
    "content/docs",
    ...prefix,
    ...slugs.slice(0, -1),
    `${name}.mdx`
  )
}

// Reads the date from the frontmatter of a changelog file.
export function getDateFromFile(
  slugs: string[],
  locale: Locale = docsI18n.defaultLanguage
) {
  const filePath = changelogFilePath(slugs, locale)
  if (!filePath) {
    return null
  }
  try {
    const content = fs.readFileSync(filePath, "utf-8")
    const { attributes } = fm<{ date?: string | Date }>(content)
    if (attributes.date) {
      return new Date(attributes.date)
    }
  } catch {
    // File not found or parse error.
  }
  return null
}

// Gets all changelog pages sorted by date descending.
export function getChangelogPages(locale: Locale = docsI18n.defaultLanguage) {
  return source
    .getPages(locale)
    .filter((page) => page.slugs[0] === "changelog" && page.slugs.length > 1)
    .map((page) => ({
      ...page,
      date: getDateFromFile(page.slugs, locale),
    }))
    .sort((a, b) => {
      const dateA = a.date?.getTime() ?? 0
      const dateB = b.date?.getTime() ?? 0
      return dateB - dateA
    })
}
