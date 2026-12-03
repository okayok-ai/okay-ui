"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Button } from "@/styles/aria-nova/ui/button"
import { Tooltip, TooltipTrigger } from "@/styles/aria-nova/ui/tooltip"

export function TooltipDisabled() {
  const { t } = useTranslations()

  return (
    <>
      <TooltipTrigger>
        <span className="inline-block w-fit">
          <Button variant="outline" isDisabled>
            {t("examples.disabled")}</Button>
        </span>
        <Tooltip>
          <p>{t("examples.tooltip.featureCurrentlyUnavailable")}</p>
        </Tooltip>
      </TooltipTrigger>
    </>
  )
}
