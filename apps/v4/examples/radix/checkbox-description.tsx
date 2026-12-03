"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Checkbox } from "@/styles/radix-nova/ui/checkbox"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/styles/radix-nova/ui/field"

export function CheckboxDescription() {
  const { t } = useTranslations()

  return (
    <FieldGroup className="mx-auto w-72">
      <Field orientation="horizontal">
        <Checkbox
          id="terms-checkbox-desc"
          name="terms-checkbox-desc"
          defaultChecked
        />
        <FieldContent>
          <FieldLabel htmlFor="terms-checkbox-desc">
            {t("examples.shared.acceptTermsAndConditions")}
          </FieldLabel>
          <FieldDescription>
            {t("visitor.byClickingThisCheckboxYouAgree2")}
          </FieldDescription>
        </FieldContent>
      </Field>
    </FieldGroup>
  )
}
