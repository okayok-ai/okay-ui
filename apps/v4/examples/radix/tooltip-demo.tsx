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
        <Button variant="outline">{t("examples.p270d13d8")}</Button>
      </TooltipTrigger>
      <TooltipContent>
        <p>{t("examples.p5a2dd6eb")}</p>
      </TooltipContent>
    </Tooltip>
  )
}
