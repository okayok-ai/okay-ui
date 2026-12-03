"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
} from "@/styles/radix-nova/ui/field"
import { Switch } from "@/styles/radix-nova/ui/switch"

export function SwitchInvalid() {
  const { t } = useTranslations()

  return (
    <Field orientation="horizontal" className="max-w-sm" data-invalid>
      <FieldContent>
        <FieldLabel htmlFor="switch-terms">
          {t("examples.shared.acceptTermsAndConditions")}
        </FieldLabel>
        <FieldDescription>
          {t("visitor.youMustAcceptTheTermsAnd")}
        </FieldDescription>
      </FieldContent>
      <Switch id="switch-terms" aria-invalid />
    </Field>
  )
}
