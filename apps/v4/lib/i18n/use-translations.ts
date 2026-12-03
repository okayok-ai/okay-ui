"use client"

import { type Locale } from "@/lib/i18n/locales"
import {
  getMessages,
  translate,
  type MessageTree,
} from "@/lib/i18n/messages"
import { useLocale } from "@/components/locale-provider"

/** Client lookup for the locale passed in from the server. */
export function useTranslations(): {
  locale: Locale
  messages: MessageTree
  t: (key: string, fallback?: string) => string
} {
  const locale = useLocale()
  const messages = getMessages(locale)

  function t(key: string, fallback?: string) {
    return translate(messages, key, fallback)
  }

  return { locale, messages, t }
}
