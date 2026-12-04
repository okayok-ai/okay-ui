"use client"

import { useCallback } from "react"

import { type Locale } from "@/lib/i18n/locales"
import { getMessages, translate, type MessageTree } from "@/lib/i18n/messages"
import { useLocale } from "@/components/locale-provider"

/** Client lookup for the locale passed in from the server. */
export function useTranslations(): {
  locale: Locale
  messages: MessageTree
  t: (key: string, fallback?: string) => string
} {
  const locale = useLocale()
  const messages = getMessages(locale)

  const t = useCallback(
    (key: string, fallback?: string) => translate(messages, key, fallback),
    [messages]
  )

  return { locale, messages, t }
}
