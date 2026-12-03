"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Checkbox } from "@/styles/radix-nova/ui/checkbox"
import { Field, FieldGroup, FieldLabel } from "@/styles/radix-nova/ui/field"

export function CheckboxBasic() {
  const { t } = useTranslations()

  return (
    <FieldGroup className="mx-auto w-56">
      <Field orientation="horizontal">
        <Checkbox id="terms-checkbox-basic" name="terms-checkbox-basic" />
        <FieldLabel htmlFor="terms-checkbox-basic">
          {t("examples.shared.acceptTermsAndConditions")}
        </FieldLabel>
      </Field>
    </FieldGroup>
  )
}
