"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Button } from "@/styles/radix-nova/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/styles/radix-nova/ui/tooltip"

export function TooltipDisabled() {
  const { t } = useTranslations()

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <span className="inline-block w-fit">
          <Button variant="outline" disabled>
            {t("examples.disabled")}</Button>
        </span>
      </TooltipTrigger>
      <TooltipContent>
        <p>{t("examples.tooltip.featureCurrentlyUnavailable")}</p>
      </TooltipContent>
    </Tooltip>
  )
}
