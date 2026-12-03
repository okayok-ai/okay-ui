"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Marker, MarkerContent } from "@/styles/radix-rhea/ui/marker"

export function MarkerShimmerDemo() {
  const { t } = useTranslations()

  return (
    <div className="flex w-full max-w-sm flex-col gap-8 py-12">
      <Marker role="status">
        <MarkerContent className="shimmer">{t("examples.thinking")}</MarkerContent>
      </Marker>
      <Marker variant="separator" role="status">
        <MarkerContent className="shimmer">{t("examples.shared.reading4Files")}</MarkerContent>
      </Marker>
    </div>
  )
}
