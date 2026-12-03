"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { HelpCircle, InfoIcon } from "lucide-react"

import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/styles/base-nova/ui/input-group"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/styles/base-nova/ui/tooltip"

export default function InputGroupTooltip() {
  const { t } = useTranslations()
  return (
    <div className="grid w-full max-w-sm gap-4">
      <InputGroup>
        <InputGroupInput placeholder={t("examples.inputGroup.enterPassword")} type="password" />
        <InputGroupAddon align="inline-end">
          <Tooltip>
            <TooltipTrigger
              render={
                <InputGroupButton
                  variant="ghost"
                  aria-label={t("examples.inputGroup.info")}
                  size="icon-xs"
                />
              }
            >
              <InfoIcon />
            </TooltipTrigger>
            <TooltipContent>
              <p>{t("examples.inputGroup.passwordMustLeast8")}</p>
            </TooltipContent>
          </Tooltip>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupInput placeholder={t("examples.inputGroup.emailAddress")} />
        <InputGroupAddon align="inline-end">
          <Tooltip>
            <TooltipTrigger
              render={
                <InputGroupButton
                  variant="ghost"
                  aria-label={t("examples.shared.help")}
                  size="icon-xs"
                />
              }
            >
              <HelpCircle />
            </TooltipTrigger>
            <TooltipContent>
              <p>{t("examples.inputGroup.wellUseSendNotifications")}</p>
            </TooltipContent>
          </Tooltip>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupInput placeholder={t("examples.inputGroup.enterApiKey")} />
        <Tooltip>
          <TooltipTrigger render={<InputGroupAddon />}>
            <InputGroupButton variant="ghost" aria-label={t("examples.shared.help")} size="icon-xs">
              <HelpCircle />
            </InputGroupButton>
          </TooltipTrigger>
          <TooltipContent side="left">
            <p>{t("examples.inputGroup.clickHelpApiKeys")}</p>
          </TooltipContent>
        </Tooltip>
      </InputGroup>
    </div>
  )
}
