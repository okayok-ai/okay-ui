"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { HelpCircle, InfoIcon } from "lucide-react"

import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/styles/aria-nova/ui/input-group"
import { Tooltip, TooltipTrigger } from "@/styles/aria-nova/ui/tooltip"

export default function InputGroupTooltip() {
  const { t } = useTranslations()
  return (
    <div className="grid w-full max-w-sm gap-4">
      <InputGroup>
        <InputGroupInput placeholder={t("examples.p570591c0")} type="password" />
        <InputGroupAddon align="inline-end">
          <TooltipTrigger>
            <InputGroupButton variant="ghost" aria-label={t("examples.p4b631f69")} size="icon-xs">
              <InfoIcon />
            </InputGroupButton>
            <Tooltip>
              <p>{t("examples.p3e7d56a9")}</p>
            </Tooltip>
          </TooltipTrigger>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupInput placeholder={t("examples.pe1b1790d")} />
        <InputGroupAddon align="inline-end">
          <TooltipTrigger>
            <InputGroupButton variant="ghost" aria-label={t("examples.pc47ae153")} size="icon-xs">
              <HelpCircle />
            </InputGroupButton>
            <Tooltip>
              <p>{t("examples.pccb2c917")}</p>
            </Tooltip>
          </TooltipTrigger>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupInput placeholder={t("examples.p4c6bf5d5")} />
        <TooltipTrigger>
          <InputGroupAddon>
            <InputGroupButton variant="ghost" aria-label={t("examples.pc47ae153")} size="icon-xs">
              <HelpCircle />
            </InputGroupButton>
          </InputGroupAddon>
          <Tooltip placement="left">
            <p>{t("examples.pa8590b88")}</p>
          </Tooltip>
        </TooltipTrigger>
      </InputGroup>
    </div>
  )
}
