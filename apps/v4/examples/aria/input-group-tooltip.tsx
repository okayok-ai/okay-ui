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
        <InputGroupInput placeholder={t("examples.inputGroup.enterPassword")} type="password" />
        <InputGroupAddon align="inline-end">
          <TooltipTrigger>
            <InputGroupButton variant="ghost" aria-label={t("examples.inputGroup.info")} size="icon-xs">
              <InfoIcon />
            </InputGroupButton>
            <Tooltip>
              <p>{t("examples.inputGroup.passwordMustLeast8")}</p>
            </Tooltip>
          </TooltipTrigger>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupInput placeholder={t("examples.inputGroup.emailAddress")} />
        <InputGroupAddon align="inline-end">
          <TooltipTrigger>
            <InputGroupButton variant="ghost" aria-label={t("examples.shared.help")} size="icon-xs">
              <HelpCircle />
            </InputGroupButton>
            <Tooltip>
              <p>{t("examples.inputGroup.wellUseSendNotifications")}</p>
            </Tooltip>
          </TooltipTrigger>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupInput placeholder={t("examples.inputGroup.enterApiKey")} />
        <TooltipTrigger>
          <InputGroupAddon>
            <InputGroupButton variant="ghost" aria-label={t("examples.shared.help")} size="icon-xs">
              <HelpCircle />
            </InputGroupButton>
          </InputGroupAddon>
          <Tooltip placement="left">
            <p>{t("examples.inputGroup.clickHelpApiKeys")}</p>
          </Tooltip>
        </TooltipTrigger>
      </InputGroup>
    </div>
  )
}
