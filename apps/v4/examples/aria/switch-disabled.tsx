"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Field, FieldLabel } from "@/styles/aria-nova/ui/field"
import { Switch } from "@/styles/aria-nova/ui/switch"

export function SwitchDisabled() {
  const { t } = useTranslations()

  return (
    <Field orientation="horizontal" data-disabled className="w-fit">
      <Switch id="switch-disabled-unchecked" isDisabled />
      <FieldLabel htmlFor="switch-disabled-unchecked">{t("examples.disabled")}</FieldLabel>
    </Field>
  )
}
