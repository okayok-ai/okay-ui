import { defineI18n } from "fumadocs-core/i18n"

import { LOCALE_OPTIONS, type Locale } from "@/lib/i18n/locales"

/**
 * File layout language. Pages without a locale directory are English.
 * This stays `en` even when the cookie default is Chinese.
 */
export const DOCS_SOURCE_LANGUAGE: Locale = "en"

/** Locale codes from the same switcher options, with English first. */
function docsLanguages(): [Locale, ...Locale[]] {
  const values = LOCALE_OPTIONS.map((option) => option.value)
  const english = values.find((value) => value === DOCS_SOURCE_LANGUAGE)
  if (!english) {
    throw new Error("LOCALE_OPTIONS must include en")
  }
  const rest = values.filter((value) => value !== english)
  return [english, ...rest]
}

/**
 * Docs i18n for the directory layout `content/docs/<locale>/...`.
 * `hideLocale: "always"` keeps URLs at `/docs/...`; the locale cookie picks the tree.
 */
export const docsI18n = defineI18n({
  languages: docsLanguages(),
  defaultLanguage: DOCS_SOURCE_LANGUAGE,
  parser: "dir",
  hideLocale: "always",
})
