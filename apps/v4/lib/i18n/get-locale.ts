import "server-only"

import { cookies } from "next/headers"

import {
  getDefaultLocale,
  isLocale,
  LOCALE_COOKIE,
  type Locale,
} from "@/lib/i18n/locales"

/**
 * Active locale from the request cookie, otherwise the configured default.
 * cookies() opts this render into dynamic so the switcher is not frozen
 * by a static page. force-static would make this jar empty.
 */
export async function getLocale(): Promise<Locale> {
  const jar = await cookies()
  const value = jar.get(LOCALE_COOKIE)?.value
  if (isLocale(value)) {
    return value
  }
  return getDefaultLocale()
}
