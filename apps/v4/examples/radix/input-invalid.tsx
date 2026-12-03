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
      <FieldLabel htmlFor="input-invalid">{t("examples.paf240ce4")}</FieldLabel>
      <Input id="input-invalid" placeholder={t("examples.p7f2f6a15")} aria-invalid />
      <FieldDescription>
        This field contains validation errors.
      </FieldDescription>
    </Field>
  )
}
