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
      <FieldLabel htmlFor="input-button-group">{t("create.search")}</FieldLabel>
      <ButtonGroup>
        <Input id="input-button-group" placeholder={t("examples.input.typeToSearch")} />
        <Button variant="outline">{t("create.search")}</Button>
      </ButtonGroup>
    </Field>
  )
}
