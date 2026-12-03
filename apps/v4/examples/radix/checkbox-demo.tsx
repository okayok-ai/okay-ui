"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Checkbox } from "@/styles/radix-nova/ui/checkbox"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldTitle,
} from "@/styles/radix-nova/ui/field"
import { Label } from "@/styles/radix-nova/ui/label"

export default function CheckboxDemo() {
  const { t } = useTranslations()

  return (
    <FieldGroup className="max-w-sm">
      <Field orientation="horizontal">
        <Checkbox id="terms-checkbox" name="terms-checkbox" />
        <Label htmlFor="terms-checkbox">{t("examples.shared.acceptTermsAndConditions")}</Label>
      </Field>
      <Field orientation="horizontal">
        <Checkbox
          id="terms-checkbox-2"
          name="terms-checkbox-2"
          defaultChecked
        />
        <FieldContent>
          <FieldLabel htmlFor="terms-checkbox-2">
            {t("examples.shared.acceptTermsAndConditions")}
          </FieldLabel>
          <FieldDescription>
            {t("visitor.byClickingThisCheckboxYouAgree")}
          </FieldDescription>
        </FieldContent>
      </Field>
      <Field orientation="horizontal" data-disabled>
        <Checkbox id="toggle-checkbox" name="toggle-checkbox" disabled />
        <FieldLabel htmlFor="toggle-checkbox">{t("examples.enableNotifications")}</FieldLabel>
      </Field>
      <FieldLabel>
        <Field orientation="horizontal">
          <Checkbox id="toggle-checkbox-2" name="toggle-checkbox-2" />
          <FieldContent>
            <FieldTitle>{t("examples.enableNotifications")}</FieldTitle>
            <FieldDescription>
              {t("visitor.youCanEnableOrDisableNotifications")}
            </FieldDescription>
          </FieldContent>
        </Field>
      </FieldLabel>
    </FieldGroup>
  )
}
