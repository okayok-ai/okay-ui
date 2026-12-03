"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { InfoIcon } from "lucide-react"

import { Field, FieldLabel } from "@/styles/radix-nova/ui/field"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@/styles/radix-nova/ui/input-group"

export function InputInputGroup() {
  const { t } = useTranslations()
  return (
    <Field>
      <FieldLabel htmlFor="input-group-url">{t("examples.input.websiteUrl")}</FieldLabel>
      <InputGroup>
        <InputGroupInput id="input-group-url" placeholder="example.com" />
        <InputGroupAddon>
          <InputGroupText>https://</InputGroupText>
        </InputGroupAddon>
        <InputGroupAddon align="inline-end">
          <InfoIcon />
        </InputGroupAddon>
      </InputGroup>
    </Field>
  )
}
