"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Marker, MarkerContent } from "@/styles/radix-rhea/ui/marker"

export function MarkerVariantsDemo() {
  const { t } = useTranslations()
  return (
    <div className="flex w-full max-w-sm flex-col gap-8 py-12">
      <Marker>
        <MarkerContent>{t("examples.pb6c1489f")}</MarkerContent>
      </Marker>
      <Marker variant="separator">
        <MarkerContent>{t("examples.p01f99a96")}</MarkerContent>
      </Marker>
      <Marker variant="border">
        <MarkerContent>{t("examples.p2ebb7bd2")}</MarkerContent>
      </Marker>
    </div>
  )
}
