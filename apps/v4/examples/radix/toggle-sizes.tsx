"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Toggle } from "@/styles/radix-nova/ui/toggle"

export function ToggleSizes() {
  const { t } = useTranslations()

  return (
    <div className="flex flex-wrap items-center gap-2">
      <Toggle variant="outline" aria-label={t("examples.toggle.small")} size="sm">
        {t("examples.small")}</Toggle>
      <Toggle variant="outline" aria-label={t("examples.toggle.default")} size="default">
        {t("create.default")}</Toggle>
      <Toggle variant="outline" aria-label={t("examples.toggle.large")} size="lg">
        {t("examples.large")}</Toggle>
    </div>
  )
}
