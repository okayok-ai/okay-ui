"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { SearchIcon } from "lucide-react"

import {
  Field,
  FieldDescription,
  FieldLabel,
} from "@/styles/radix-nova/ui/field"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/styles/radix-nova/ui/input-group"

export function InputGroupInlineStart() {
  const { t } = useTranslations()

  return (
    <Field className="max-w-sm">
      <FieldLabel htmlFor="inline-start-input">{t("examples.input")}</FieldLabel>
      <InputGroup>
        <InputGroupInput id="inline-start-input" placeholder={t("command.search")} />
        <InputGroupAddon align="inline-start">
          <SearchIcon className="text-muted-foreground" />
        </InputGroupAddon>
      </InputGroup>
      <FieldDescription>{t("examples.inputGroup.iconPositionedStart")}</FieldDescription>
    </Field>
  )
}
