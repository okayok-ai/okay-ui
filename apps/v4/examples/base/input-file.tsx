"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import {
  Field,
  FieldDescription,
  FieldLabel,
} from "@/styles/base-nova/ui/field"
import { Input } from "@/styles/base-nova/ui/input"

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
