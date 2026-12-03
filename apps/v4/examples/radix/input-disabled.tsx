"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import {
  Field,
  FieldDescription,
  FieldLabel,
} from "@/styles/radix-nova/ui/field"
import { Input } from "@/styles/radix-nova/ui/input"

export function InputDisabled() {
  const { t } = useTranslations()

  return (
    <Field data-disabled>
      <FieldLabel htmlFor="input-demo-disabled">{t("examples.email")}</FieldLabel>
      <Input
        id="input-demo-disabled"
        type="email"
        placeholder={t("examples.email")}
        disabled
      />
      <FieldDescription>{t("examples.input.fieldCurrentlyDisabled")}</FieldDescription>
    </Field>
  )
}
