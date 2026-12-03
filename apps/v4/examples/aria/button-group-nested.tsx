"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { AudioLinesIcon, PlusIcon } from "lucide-react"

import { Button } from "@/styles/aria-nova/ui/button"
import { ButtonGroup } from "@/styles/aria-nova/ui/button-group"
import { Input } from "@/styles/aria-nova/ui/input"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/styles/aria-nova/ui/input-group"
import { Tooltip, TooltipTrigger } from "@/styles/aria-nova/ui/tooltip"

export function ButtonGroupNested() {
  const { t } = useTranslations()
  return (
    <ButtonGroup>
      <ButtonGroup>
        <Button variant="outline" size="icon">
          <PlusIcon />
        </Button>
      </ButtonGroup>
      <ButtonGroup>
        <InputGroup>
          <InputGroupInput placeholder={t("examples.shared.sendAMessage")} />
          <TooltipTrigger>
            <InputGroupAddon align="inline-end">
              <AudioLinesIcon />
            </InputGroupAddon>
            <Tooltip>{t("examples.buttonGroup.voiceMode")}</Tooltip>
          </TooltipTrigger>
        </InputGroup>
      </ButtonGroup>
    </ButtonGroup>
  )
}
