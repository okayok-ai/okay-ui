"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { EyeOffIcon } from "lucide-react"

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

export function InputGroupInlineEnd() {
  const { t } = useTranslations()

  return (
    <Field className="max-w-sm">
      <FieldLabel htmlFor="inline-end-input">{t("examples.input")}</FieldLabel>
      <InputGroup>
        <InputGroupInput
          id="inline-end-input"
          type="password"
          placeholder={t("examples.inputGroup.enterPassword")}
        />
        <InputGroupAddon align="inline-end">
          <EyeOffIcon />
        </InputGroupAddon>
      </InputGroup>
      <FieldDescription>{t("examples.inputGroup.iconPositionedEnd")}</FieldDescription>
    </Field>
  )
}
