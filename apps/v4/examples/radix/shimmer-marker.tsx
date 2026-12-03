"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import {
  Marker,
  MarkerContent,
  MarkerIcon,
} from "@/styles/radix-rhea/ui/marker"
import { Spinner } from "@/styles/radix-rhea/ui/spinner"

export function ShimmerMarker() {
  const { t } = useTranslations()

  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <Marker role="status">
        <MarkerIcon>
          <Spinner />
        </MarkerIcon>
        <MarkerContent className="shimmer">{t("examples.thinking")}</MarkerContent>
      </Marker>
      <Marker variant="separator" role="status">
        <MarkerContent className="shimmer">{t("examples.shared.reading4Files")}</MarkerContent>
      </Marker>
    </div>
  )
}
