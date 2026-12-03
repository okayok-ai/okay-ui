"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Button } from "@/styles/base-nova/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/styles/base-nova/ui/tooltip"

export function TooltipDemo() {
  const { t } = useTranslations()
  return (
    <Tooltip>
      <TooltipTrigger render={<Button variant="outline" />}>
        {t("examples.tooltip.hover")}
      </TooltipTrigger>
      <TooltipContent>
        <p>{t("examples.tooltip.addToLibrary")}</p>
      </TooltipContent>
    </Tooltip>
  )
}
