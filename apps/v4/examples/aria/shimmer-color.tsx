"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
export function ShimmerColor() {
  const { t } = useTranslations()

  return (
    <div className="flex flex-col items-center gap-2 text-sm text-muted-foreground">
      <p className="shimmer shimmer-color-blue-500/60">
        {t("examples.generating")}</p>
      <p className="shimmer shimmer-color-[#378ADD]">
        {t("examples.generating")}</p>
    </div>
  )
}
