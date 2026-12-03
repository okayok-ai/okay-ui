"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/styles/radix-nova/ui/field"
import { Input } from "@/styles/radix-nova/ui/input"

export function FieldFieldset() {
  const { t } = useTranslations()
  return (
    <FieldSet className="w-full max-w-sm">
      <FieldLegend>{t("examples.p477f95df")}</FieldLegend>
      <FieldDescription>
        We need your address to deliver your order.
      </FieldDescription>
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="street">{t("examples.pea00c66e")}</FieldLabel>
          <Input id="street" type="text" placeholder="123 Main St" />
        </Field>
        <div className="grid grid-cols-2 gap-4">
          <Field>
            <FieldLabel htmlFor="city">{t("examples.p4271627f")}</FieldLabel>
            <Input id="city" type="text" placeholder={t("examples.p3dddf7fe")} />
          </Field>
          <Field>
            <FieldLabel htmlFor="zip">{t("examples.pc7ac934c")}</FieldLabel>
            <Input id="zip" type="text" placeholder="90502" />
          </Field>
        </div>
      </FieldGroup>
    </FieldSet>
  )
}
