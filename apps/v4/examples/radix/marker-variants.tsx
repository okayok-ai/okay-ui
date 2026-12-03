"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Marker, MarkerContent } from "@/styles/radix-rhea/ui/marker"

export function MarkerVariantsDemo() {
  const { t } = useTranslations()
  return (
    <div className="flex w-full max-w-sm flex-col gap-8 py-12">
      <Marker>
        <MarkerContent>{t("examples.marker.defaultMarkerInlineNotes")}</MarkerContent>
      </Marker>
      <Marker variant="separator">
        <MarkerContent>{t("examples.marker.separatorMarker")}</MarkerContent>
      </Marker>
      <Marker variant="border">
        <MarkerContent>{t("examples.marker.borderMarkerRowBoundaries")}</MarkerContent>
      </Marker>
    </div>
  )
}
