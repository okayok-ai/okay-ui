"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
export function ShimmerNone() {
  const { t } = useTranslations()

  return (
    <div className="flex flex-col items-center gap-3 text-sm text-muted-foreground">
      <p className="shimmer md:shimmer-none">{t("examples.generating")}</p>
      <p className="font-mono text-xs">shimmer md:shimmer-none</p>
    </div>
  )
}
