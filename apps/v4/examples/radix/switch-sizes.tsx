"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Field, FieldGroup, FieldLabel } from "@/styles/radix-nova/ui/field"
import { Switch } from "@/styles/radix-nova/ui/switch"

export function SwitchSizes() {
  const { t } = useTranslations()

  return (
    <FieldGroup className="w-full max-w-[10rem]">
      <Field orientation="horizontal">
        <Switch id="switch-size-sm" size="sm" />
        <FieldLabel htmlFor="switch-size-sm">{t("examples.small")}</FieldLabel>
      </Field>
      <Field orientation="horizontal">
        <Switch id="switch-size-default" size="default" />
        <FieldLabel htmlFor="switch-size-default">{t("examples.defaultLabel")}</FieldLabel>
      </Field>
    </FieldGroup>
  )
}
