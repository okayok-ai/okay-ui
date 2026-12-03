"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import {
  Field,
  FieldDescription,
  FieldLabel,
} from "@/styles/radix-nova/ui/field"
import { Input } from "@/styles/radix-nova/ui/input"

export function InputInvalid() {
  const { t } = useTranslations()
  return (
    <Field data-invalid>
      <FieldLabel htmlFor="input-invalid">{t("examples.input.invalidInput")}</FieldLabel>
      <Input id="input-invalid" placeholder={t("examples.shared.error")} aria-invalid />
      <FieldDescription>
        {t("visitor.thisFieldContainsValidationErrors")}
      </FieldDescription>
    </Field>
  )
}
