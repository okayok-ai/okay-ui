"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Field, FieldLabel } from "@/styles/radix-nova/ui/field"
import { Textarea } from "@/styles/radix-nova/ui/textarea"

export function TextareaDisabled() {
  const { t } = useTranslations()

  return (
    <Field data-disabled>
      <FieldLabel htmlFor="textarea-disabled">{t("examples.message")}</FieldLabel>
      <Textarea
        id="textarea-disabled"
        placeholder={t("examples.textarea.typeYourMessageHere")}
        disabled
      />
    </Field>
  )
}
