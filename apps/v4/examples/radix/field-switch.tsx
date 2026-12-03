"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Field, FieldLabel } from "@/styles/radix-nova/ui/field"
import { Switch } from "@/styles/radix-nova/ui/switch"

export default function FieldSwitch() {
  const { t } = useTranslations()
  return (
    <Field orientation="horizontal" className="w-fit">
      <FieldLabel htmlFor="2fa">{t("examples.field.multiFactorAuthentication")}</FieldLabel>
      <Switch id="2fa" />
    </Field>
  )
}
