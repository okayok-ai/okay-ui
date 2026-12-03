"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Toggle } from "@/styles/aria-nova/ui/toggle"

export function ToggleDisabled() {
  const { t } = useTranslations()

  return (
    <div className="flex flex-wrap items-center gap-2">
      <Toggle aria-label={t("examples.toggle.disabled")} isDisabled>
        {t("examples.disabled")}</Toggle>
      <Toggle variant="outline" aria-label={t("examples.toggle.disabledOutline")} isDisabled>
        {t("examples.disabled")}</Toggle>
    </div>
  )
}
