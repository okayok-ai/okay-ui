"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import {
  Field,
  FieldDescription,
  FieldLabel,
} from "@/styles/radix-nova/ui/field"
import { Input } from "@/styles/radix-nova/ui/input"

export function InputDemo() {
  const { t } = useTranslations()
  return (
    <Field>
      <FieldLabel htmlFor="input-demo-api-key">{t("examples.input.apiKey")}</FieldLabel>
      <Input id="input-demo-api-key" type="password" placeholder="sk-..." />
      <FieldDescription>
        {t("visitor.yourApiKeyIsEncryptedAnd")}
      </FieldDescription>
    </Field>
  )
}
