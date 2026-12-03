"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import {
  Field,
  FieldDescription,
  FieldLabel,
} from "@/styles/radix-nova/ui/field"
import { Textarea } from "@/styles/radix-nova/ui/textarea"

export function TextareaField() {
  const { t } = useTranslations()

  return (
    <Field>
      <FieldLabel htmlFor="textarea-message">{t("examples.message")}</FieldLabel>
      <FieldDescription>{t("examples.textarea.enterYourMessageBelow")}</FieldDescription>
      <Textarea id="textarea-message" placeholder={t("examples.textarea.typeYourMessageHere")} />
    </Field>
  )
}
