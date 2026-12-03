"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { SaveIcon } from "lucide-react"

import { Button } from "@/styles/aria-nova/ui/button"
import { Kbd } from "@/styles/aria-nova/ui/kbd"
import { Tooltip, TooltipTrigger } from "@/styles/aria-nova/ui/tooltip"

export function TooltipKeyboard() {
  const { t } = useTranslations()

  return (
    <TooltipTrigger>
      <Button variant="outline" size="icon-sm">
        <SaveIcon />
      </Button>
      <Tooltip>
        {t("ui.saveChanges")} <Kbd>S</Kbd>
      </Tooltip>
    </TooltipTrigger>
  )
}
