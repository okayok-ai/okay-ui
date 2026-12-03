"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import {
  Field,
  FieldDescription,
  FieldLabel,
} from "@/styles/radix-nova/ui/field"
import { Input } from "@/styles/radix-nova/ui/input"

export function InputRequired() {
  const { t } = useTranslations()
  return (
    <Field>
      <FieldLabel htmlFor="input-required">
        Required Field <span className="text-destructive">*</span>
      </FieldLabel>
      <Input
        id="input-required"
        placeholder={t("examples.pdedbaded")}
        required
      />
      <FieldDescription>{t("examples.p15921756")}</FieldDescription>
    </Field>
  )
}
