"use client"

import { useCopy } from "@/lib/i18n/use-copy"
import { useTranslations } from "@/lib/i18n/use-translations"

// Sample labels that are not in the shared copy set, mapped to catalog keys.
const labelKeys: Record<string, string> = {
  "Acme Inc": "examples.sidebar.acmeInc",
  "Acme Corp.": "examples.sidebar.acmeCorp",
  "Evil Corp.": "examples.sidebar.evilCorp",
  Enterprise: "examples.plan.enterprise",
  Startup: "examples.sidebar.startup",
  Free: "examples.sidebar.free",
  Genesis: "examples.sidebar.genesis",
  Quantum: "examples.sidebar.quantum",
  Limits: "examples.sidebar.limits",
}

export function useLocalizedLabels() {
  const { t } = useTranslations()
  const copyText = useCopy()

  function label(text: string) {
    const key = labelKeys[text]
    return key ? t(key) : copyText(text)
  }

  return { t, label }
}
