import { enCatalog, zhCatalog } from "@/lib/i18n/catalogs"
import { type Locale } from "@/lib/i18n/locales"

export type MessageTree = {
  [key: string]: string | MessageTree
}

/** Turn imported JSON into a string tree. Non-string leaves are dropped. */
function readMessageTree(value: unknown): MessageTree {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return {}
  }

  const tree: MessageTree = {}
  for (const [key, child] of Object.entries(value)) {
    if (typeof child === "string") {
      tree[key] = child
      continue
    }
    if (typeof child === "object" && child !== null && !Array.isArray(child)) {
      tree[key] = readMessageTree(child)
    }
  }
  return tree
}

const catalogs: Record<Locale, MessageTree> = {
  en: readMessageTree(enCatalog),
  zh: readMessageTree(zhCatalog),
}

/** Message catalog for locale. Reads messages/en and messages/zh by key prefix. */
export function getMessages(locale: Locale): MessageTree {
  return catalogs[locale]
}

/**
 * Looks up a message. Flat keys such as "nav.docs" win.
 * Nested objects are also accepted. Missing keys return fallback, or the key.
 */
export function translate(
  messages: MessageTree,
  key: string,
  fallback?: string
): string {
  const direct = messages[key]
  if (typeof direct === "string") {
    return direct
  }

  const parts = key.split(".")
  if (parts.length < 2) {
    return fallback ?? key
  }

  let current: string | MessageTree = messages
  for (const part of parts) {
    if (typeof current !== "object") {
      return fallback ?? key
    }
    const next = current[part]
    if (next === undefined) {
      return fallback ?? key
    }
    current = next
  }

  if (typeof current === "string") {
    return current
  }
  return fallback ?? key
}

/** 按名称替换文案里的 {done}、{total} 这类占位符；缺的占位符保持原样。 */
export function fillMessage(
  template: string,
  values: Record<string, string | number>
): string {
  return template.replace(/\{([A-Za-z0-9_]+)\}/g, (match, name) => {
    if (typeof name !== "string") return match
    if (!Object.prototype.hasOwnProperty.call(values, name)) return match
    return String(values[name])
  })
}
