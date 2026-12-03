"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { SaveIcon } from "lucide-react"

import { Button } from "@/styles/base-nova/ui/button"
import { Kbd } from "@/styles/base-nova/ui/kbd"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/styles/base-nova/ui/tooltip"

export function TooltipKeyboard() {
  const { t } = useTranslations()

  return (
    <Tooltip>
      <TooltipTrigger render={<Button variant="outline" size="icon-sm" />}>
        <SaveIcon />
      </TooltipTrigger>
      <TooltipContent>
        {t("ui.saveChanges")} <Kbd>S</Kbd>
      </TooltipContent>
    </Tooltip>
  )
}
