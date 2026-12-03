"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { ArrowUpIcon } from "lucide-react"

import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupTextarea,
} from "@/styles/radix-nova/ui/input-group"
import { Spinner } from "@/styles/radix-nova/ui/spinner"

export function SpinnerInputGroup() {
  const { t } = useTranslations()

  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <InputGroup>
        <InputGroupInput placeholder={t("examples.shared.sendAMessage")} disabled />
        <InputGroupAddon align="inline-end">
          <Spinner />
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupTextarea placeholder={t("examples.shared.sendAMessage")} disabled />
        <InputGroupAddon align="block-end">
          <Spinner /> {t("visitor.validating")}
          <InputGroupButton className="ml-auto" variant="default">
            <ArrowUpIcon />
            <span className="sr-only">{t("examples.send")}</span>
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </div>
  )
}
