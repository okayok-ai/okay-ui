"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Button } from "@/styles/aria-nova/ui/button"
import { Tooltip, TooltipTrigger } from "@/styles/aria-nova/ui/tooltip"

export function TooltipDemo() {
  const { t } = useTranslations()
  return (
    <TooltipTrigger>
      <Button variant="outline">{t("examples.p270d13d8")}</Button>
      <Tooltip>
        <p>{t("examples.p5a2dd6eb")}</p>
      </Tooltip>
    </TooltipTrigger>
  )
}
