"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Button } from "@/styles/base-nova/ui/button"
import { Field } from "@/styles/base-nova/ui/field"
import { Input } from "@/styles/base-nova/ui/input"

export function InputInline() {
  const { t } = useTranslations()

  return (
    <Field orientation="horizontal">
      <Input type="search" placeholder={t("command.search")} />
      <Button>{t("examples.search")}</Button>
    </Field>
  )
}
