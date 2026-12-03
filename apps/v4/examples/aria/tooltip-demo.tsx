"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Button } from "@/styles/aria-nova/ui/button"
import { Tooltip, TooltipTrigger } from "@/styles/aria-nova/ui/tooltip"

export function TooltipDemo() {
  const { t } = useTranslations()
  return (
    <TooltipTrigger>
      <Button variant="outline">{t("examples.tooltip.hover")}</Button>
      <Tooltip>
        <p>{t("examples.tooltip.addToLibrary")}</p>
      </Tooltip>
    </TooltipTrigger>
  )
}
