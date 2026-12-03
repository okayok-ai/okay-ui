"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Button } from "@/styles/base-nova/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/styles/base-nova/ui/tooltip"

export function TooltipSides() {
  const { t } = useTranslations()
  return (
    <div className="flex flex-wrap gap-2">
      {(["left", "top", "bottom", "right"] as const).map((side) => (
        <Tooltip key={side}>
          <TooltipTrigger
            render={<Button variant="outline" className="w-fit capitalize" />}
          >
            {side}
          </TooltipTrigger>
          <TooltipContent side={side}>
            <p>{t("examples.tooltip.addToLibrary")}</p>
          </TooltipContent>
        </Tooltip>
      ))}
    </div>
  )
}
