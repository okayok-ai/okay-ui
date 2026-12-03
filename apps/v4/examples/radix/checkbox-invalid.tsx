"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Checkbox } from "@/styles/radix-nova/ui/checkbox"
import { Field, FieldGroup, FieldLabel } from "@/styles/radix-nova/ui/field"

export function CheckboxInvalid() {
  const { t } = useTranslations()

  return (
    <FieldGroup className="mx-auto w-56">
      <Field orientation="horizontal" data-invalid>
        <Checkbox
          id="terms-checkbox-invalid"
          name="terms-checkbox-invalid"
          aria-invalid
        />
        <FieldLabel htmlFor="terms-checkbox-invalid">
          {t("examples.shared.acceptTermsAndConditions")}
        </FieldLabel>
      </Field>
    </FieldGroup>
  )
}
