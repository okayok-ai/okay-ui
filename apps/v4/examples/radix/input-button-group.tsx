"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Button } from "@/styles/radix-nova/ui/button"
import { ButtonGroup } from "@/styles/radix-nova/ui/button-group"
import { Field, FieldLabel } from "@/styles/radix-nova/ui/field"
import { Input } from "@/styles/radix-nova/ui/input"

export function InputButtonGroup() {
  const { t } = useTranslations()

  return (
    <Field>
      <FieldLabel htmlFor="input-button-group">{t("examples.search")}</FieldLabel>
      <ButtonGroup>
        <Input id="input-button-group" placeholder={t("examples.p6d902248")} />
        <Button variant="outline">{t("examples.search")}</Button>
      </ButtonGroup>
    </Field>
  )
}
