"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Checkbox } from "@/styles/radix-nova/ui/checkbox"
import { Field, FieldGroup, FieldLabel } from "@/styles/radix-nova/ui/field"

export function CheckboxDisabled() {
  const { t } = useTranslations()

  return (
    <FieldGroup className="mx-auto w-56">
      <Field orientation="horizontal" data-disabled>
        <Checkbox
          id="toggle-checkbox-disabled"
          name="toggle-checkbox-disabled"
          disabled
        />
        <FieldLabel htmlFor="toggle-checkbox-disabled">
          {t("examples.enableNotifications")}</FieldLabel>
      </Field>
    </FieldGroup>
  )
}
