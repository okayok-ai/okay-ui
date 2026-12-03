"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Button } from "@/registry/new-york-v4/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/registry/new-york-v4/ui/tooltip"

export default function TooltipDemo() {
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
