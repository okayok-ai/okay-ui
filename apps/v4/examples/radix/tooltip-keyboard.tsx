"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { SaveIcon } from "lucide-react"

import { Button } from "@/styles/radix-nova/ui/button"
import { Kbd } from "@/styles/radix-nova/ui/kbd"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/styles/radix-nova/ui/tooltip"

export function TooltipKeyboard() {
  const { t } = useTranslations()

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button variant="outline" size="icon-sm">
          <SaveIcon />
        </Button>
      </TooltipTrigger>
      <TooltipContent>
        {t("ui.saveChanges")} <Kbd>S</Kbd>
      </TooltipContent>
    </Tooltip>
  )
}
