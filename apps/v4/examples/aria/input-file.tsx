"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import {
  Field,
  FieldDescription,
  FieldLabel,
} from "@/styles/aria-nova/ui/field"
import { Input } from "@/styles/aria-nova/ui/input"

export function InputFile() {
  const { t } = useTranslations()
  return (
    <Field>
      <FieldLabel htmlFor="picture">{t("examples.input.picture")}</FieldLabel>
      <Input id="picture" type="file" />
      <FieldDescription>{t("examples.input.selectPictureUpload")}</FieldDescription>
    </Field>
  )
}
