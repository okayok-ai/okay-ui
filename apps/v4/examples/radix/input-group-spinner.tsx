"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { LoaderIcon } from "lucide-react"

import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@/styles/radix-nova/ui/input-group"
import { Spinner } from "@/styles/radix-nova/ui/spinner"

export default function InputGroupSpinner() {
  const { t } = useTranslations()
  return (
    <div className="grid w-full max-w-sm gap-4">
      <InputGroup>
        <InputGroupInput placeholder={t("command.searching")} />
        <InputGroupAddon align="inline-end">
          <Spinner />
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupInput placeholder={t("examples.inputGroup.processing")} />
        <InputGroupAddon>
          <Spinner />
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupInput placeholder={t("examples.inputGroup.savingChanges")} />
        <InputGroupAddon align="inline-end">
          <InputGroupText>{t("examples.inputGroup.saving")}</InputGroupText>
          <Spinner />
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupInput placeholder={t("examples.inputGroup.refreshingData")} />
        <InputGroupAddon>
          <LoaderIcon className="animate-spin" />
        </InputGroupAddon>
        <InputGroupAddon align="inline-end">
          <InputGroupText className="text-muted-foreground">
            {t("visitor.pleaseWait")}
          </InputGroupText>
        </InputGroupAddon>
      </InputGroup>
    </div>
  )
}
