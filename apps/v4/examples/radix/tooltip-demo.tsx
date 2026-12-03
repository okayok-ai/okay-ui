"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Button } from "@/styles/radix-nova/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/styles/radix-nova/ui/tooltip"

export function TooltipDemo() {
  const { t } = useTranslations()
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button variant="outline">{t("examples.tooltip.hover")}</Button>
      </TooltipTrigger>
      <TooltipContent>
        <p>{t("examples.tooltip.addToLibrary")}</p>
      </TooltipContent>
    </Tooltip>
  )
}
