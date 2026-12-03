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
      <FieldLegend>{t("examples.field.addressInformation")}</FieldLegend>
      <FieldDescription>
        {t("visitor.weNeedYourAddressToDeliver")}
      </FieldDescription>
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="street">{t("examples.field.streetAddress")}</FieldLabel>
          <Input id="street" type="text" placeholder="123 Main St" />
        </Field>
        <div className="grid grid-cols-2 gap-4">
          <Field>
            <FieldLabel htmlFor="city">{t("examples.field.city")}</FieldLabel>
            <Input id="city" type="text" placeholder={t("examples.field.newYork")} />
          </Field>
          <Field>
            <FieldLabel htmlFor="zip">{t("examples.field.postalCode")}</FieldLabel>
            <Input id="zip" type="text" placeholder="90502" />
          </Field>
        </div>
      </FieldGroup>
    </FieldSet>
  )
}
