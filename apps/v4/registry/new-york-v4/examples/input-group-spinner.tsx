"use client"

import { LoaderIcon } from "lucide-react"

import { useTranslations } from "@/lib/i18n/use-translations"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@/registry/new-york-v4/ui/input-group"
import { Spinner } from "@/registry/new-york-v4/ui/spinner"

export default function InputGroupSpinner() {
  const { t } = useTranslations()

  return (
    <div className="grid w-full max-w-sm gap-4">
      <InputGroup data-disabled>
        <InputGroupInput placeholder={t("command.searching")} disabled />
        <InputGroupAddon align="inline-end">
          <Spinner />
        </InputGroupAddon>
      </InputGroup>
      <InputGroup data-disabled>
        <InputGroupInput
          placeholder={t("examples.inputGroup.processing")}
          disabled
        />
        <InputGroupAddon>
          <Spinner />
        </InputGroupAddon>
      </InputGroup>
      <InputGroup data-disabled>
        <InputGroupInput
          placeholder={t("examples.inputGroup.savingChanges")}
          disabled
        />
        <InputGroupAddon align="inline-end">
          <InputGroupText>{t("examples.inputGroup.saving")}</InputGroupText>
          <Spinner />
        </InputGroupAddon>
      </InputGroup>
      <InputGroup data-disabled>
        <InputGroupInput
          placeholder={t("examples.inputGroup.refreshingData")}
          disabled
        />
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
