import "server-only"

import { getLocale } from "@/lib/i18n/get-locale"
import { type Locale } from "@/lib/i18n/locales"
import {
  getMessages,
  translate,
  type MessageTree,
} from "@/lib/i18n/messages"

export async function getTranslator(): Promise<{
  locale: Locale
  messages: MessageTree
  t: (key: string, fallback?: string) => string
}> {
  const locale = await getLocale()
  const messages = getMessages(locale)

  function t(key: string, fallback?: string) {
    return translate(messages, key, fallback)
  }

  return { locale, messages, t }
}
