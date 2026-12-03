"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
export function ShimmerDemo() {
  const { t } = useTranslations()

  return (
    <p className="shimmer text-sm text-muted-foreground">
      {t("examples.generating")}</p>
  )
}
