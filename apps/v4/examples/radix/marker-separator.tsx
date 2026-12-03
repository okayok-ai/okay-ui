"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Marker, MarkerContent } from "@/styles/radix-rhea/ui/marker"

export function MarkerSeparatorDemo() {
  const { t } = useTranslations()
  return (
    <div className="flex w-full max-w-sm flex-col gap-8 py-12">
      <Marker variant="separator">
        <MarkerContent>{t("examples.p24345a14")}</MarkerContent>
      </Marker>
      <Marker variant="separator">
        <MarkerContent>{t("examples.pe7c6277b")}</MarkerContent>
      </Marker>
      <Marker variant="separator">
        <MarkerContent>{t("examples.pdb37e45f")}</MarkerContent>
      </Marker>
    </div>
  )
}
