"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Button } from "@/styles/radix-nova/ui/button"
import { ButtonGroup } from "@/styles/radix-nova/ui/button-group"
import { Kbd, KbdGroup } from "@/styles/radix-nova/ui/kbd"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/styles/radix-nova/ui/tooltip"

export default function KbdTooltip() {
  const { t } = useTranslations()

  return (
    <div className="flex flex-wrap gap-4">
      <ButtonGroup>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="outline">{t("examples.save")}</Button>
          </TooltipTrigger>
          <TooltipContent>
            {t("ui.saveChanges")} <Kbd>S</Kbd>
          </TooltipContent>
        </Tooltip>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="outline">{t("examples.kbd.print")}</Button>
          </TooltipTrigger>
          <TooltipContent>
            {t("examples.kbd.printDocument")}{" "}
            <KbdGroup>
              <Kbd>{t("examples.shared.ctrl")}</Kbd>
              <Kbd>P</Kbd>
            </KbdGroup>
          </TooltipContent>
        </Tooltip>
      </ButtonGroup>
    </div>
  )
}
