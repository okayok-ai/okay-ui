/**
 * One switcher option. `const` keeps `value` as a literal so Locale stays in sync.
 * Add a language by appending one call below; catalogs live in messages/<value>.json.
 */
function localeOption<const Value extends string>(value: Value, label: string) {
  return { value, label }
}

/** Languages offered in the UI switcher. */
export const LOCALE_OPTIONS = [
  localeOption("en", "English"),
  localeOption("zh", "中文"),
]

export type Locale = (typeof LOCALE_OPTIONS)[number]["value"]

/** Locale codes derived from LOCALE_OPTIONS. */
export const LOCALES: readonly Locale[] = LOCALE_OPTIONS.map(
  (option) => option.value
)

/** Cookie written by the language switcher. */
export const LOCALE_COOKIE = "locale"

/**
 * Used when NEXT_PUBLIC_DEFAULT_LOCALE is unset or not one of LOCALE_OPTIONS.
 * Set NEXT_PUBLIC_DEFAULT_LOCALE=zh to default the site to Chinese.
 */
export const DEFAULT_LOCALE: Locale = "en"

export function isLocale(value: string | undefined): value is Locale {
  return LOCALE_OPTIONS.some((option) => option.value === value)
}

/** Default locale: env var when it is a known locale, otherwise DEFAULT_LOCALE. */
export function getDefaultLocale(): Locale {
  const configured = process.env.NEXT_PUBLIC_DEFAULT_LOCALE
  if (isLocale(configured)) {
    return configured
  }
  return DEFAULT_LOCALE
}
