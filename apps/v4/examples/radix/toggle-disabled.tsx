"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Toggle } from "@/styles/radix-nova/ui/toggle"

export function ToggleDisabled() {
  const { t } = useTranslations()

  return (
    <div className="flex flex-wrap items-center gap-2">
      <Toggle aria-label={t("examples.pb7494d36")} disabled>
        {t("examples.disabled")}</Toggle>
      <Toggle variant="outline" aria-label={t("examples.p8b65f9aa")} disabled>
        {t("examples.disabled")}</Toggle>
    </div>
  )
}
