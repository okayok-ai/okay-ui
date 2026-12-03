"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Button } from "@/styles/base-nova/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/styles/base-nova/ui/tooltip"

export function TooltipDisabled() {
  const { t } = useTranslations()

  return (
    <>
      <Tooltip>
        <TooltipTrigger render={<span className="inline-block w-fit" />}>
          <Button variant="outline" disabled>
            {t("examples.disabled")}</Button>
        </TooltipTrigger>
        <TooltipContent>
          <p>{t("examples.tooltip.featureCurrentlyUnavailable")}</p>
        </TooltipContent>
      </Tooltip>
    </>
  )
}
