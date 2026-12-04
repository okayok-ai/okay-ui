"use client"

import { useTranslations } from "@/lib/i18n/use-translations"

// Base-color names reuse the existing sera.theme.* / theme.* keys; chart-only
// colors live under create.theme.*.
const THEME_LABEL_KEYS: Record<string, string> = {
  amber: "create.theme.amber",
  blue: "theme.blue",
  cyan: "create.theme.cyan",
  emerald: "create.theme.emerald",
  fuchsia: "create.theme.fuchsia",
  green: "theme.green",
  indigo: "create.theme.indigo",
  lime: "create.theme.lime",
  mauve: "sera.theme.mauve",
  mist: "sera.theme.mist",
  neutral: "sera.theme.neutral",
  olive: "sera.theme.olive",
  orange: "theme.orange",
  pink: "create.theme.pink",
  purple: "create.theme.purple",
  red: "theme.red",
  rose: "theme.rose",
  sky: "create.theme.sky",
  stone: "sera.theme.stone",
  taupe: "sera.theme.taupe",
  teal: "create.theme.teal",
  violet: "theme.violet",
  yellow: "theme.yellow",
  zinc: "sera.theme.zinc",
}

export function useThemeLabel() {
  const { t } = useTranslations()

  return (theme: { name: string; title?: string; label?: string }) => {
    const key = THEME_LABEL_KEYS[theme.name]
    return key ? t(key) : (theme.title ?? theme.label ?? theme.name)
  }
}
