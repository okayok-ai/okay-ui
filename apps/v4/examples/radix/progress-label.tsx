"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Field, FieldLabel } from "@/styles/radix-nova/ui/field"
import { Progress } from "@/styles/radix-nova/ui/progress"

export function ProgressWithLabel() {
  const { t } = useTranslations()
  return (
    <Field className="w-full max-w-sm">
      <FieldLabel htmlFor="progress-upload">
        <span>{t("examples.progress.uploadProgress")}</span>
        <span className="ml-auto">66%</span>
      </FieldLabel>
      <Progress value={66} id="progress-upload" />
    </Field>
  )
}
