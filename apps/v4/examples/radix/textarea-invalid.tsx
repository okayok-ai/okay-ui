"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import {
  Field,
  FieldDescription,
  FieldLabel,
} from "@/styles/radix-nova/ui/field"
import { Textarea } from "@/styles/radix-nova/ui/textarea"

export function TextareaInvalid() {
  const { t } = useTranslations()

  return (
    <Field data-invalid>
      <FieldLabel htmlFor="textarea-invalid">{t("examples.message")}</FieldLabel>
      <Textarea
        id="textarea-invalid"
        placeholder={t("examples.textarea.typeYourMessageHere")}
        aria-invalid
      />
      <FieldDescription>{t("examples.textarea.enterAValidMessage")}</FieldDescription>
    </Field>
  )
}
