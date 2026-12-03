"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Toggle } from "@/styles/radix-nova/ui/toggle"

export function ToggleSizes() {
  const { t } = useTranslations()

  return (
    <div className="flex flex-wrap items-center gap-2">
      <Toggle variant="outline" aria-label={t("examples.p1b4589d1")} size="sm">
        {t("examples.small")}</Toggle>
      <Toggle variant="outline" aria-label={t("examples.p69be2499")} size="default">
        {t("examples.defaultLabel")}</Toggle>
      <Toggle variant="outline" aria-label={t("examples.pffe1a87d")} size="lg">
        {t("examples.large")}</Toggle>
    </div>
  )
}
