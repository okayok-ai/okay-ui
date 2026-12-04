"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Button } from "@/styles/aria-nova/ui/button"
import { ButtonGroup } from "@/styles/aria-nova/ui/button-group"
import { Kbd, KbdGroup } from "@/styles/aria-nova/ui/kbd"
import { Tooltip, TooltipTrigger } from "@/styles/aria-nova/ui/tooltip"

export default function KbdTooltip() {
  const { t } = useTranslations()

  return (
    <div className="flex flex-wrap gap-4">
      <ButtonGroup>
        <TooltipTrigger>
          <Button variant="outline">{t("examples.save")}</Button>
          <Tooltip>
            {t("ui.saveChanges")} <Kbd>S</Kbd>
          </Tooltip>
        </TooltipTrigger>
        <TooltipTrigger>
          <Button variant="outline">{t("examples.kbd.print")}</Button>
          <Tooltip>
            {t("examples.kbd.printDocument")}{" "}
            <KbdGroup>
              <Kbd>{t("examples.shared.ctrl")}</Kbd>
              <Kbd>P</Kbd>
            </KbdGroup>
          </Tooltip>
        </TooltipTrigger>
      </ButtonGroup>
    </div>
  )
}
