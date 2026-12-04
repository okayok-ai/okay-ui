"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Badge } from "@/styles/radix-nova/ui/badge"
import { Field, FieldLabel } from "@/styles/radix-nova/ui/field"
import { Input } from "@/styles/radix-nova/ui/input"

export function InputBadge() {
  const { t } = useTranslations()

  return (
    <Field>
      <FieldLabel htmlFor="input-badge">
        {t("examples.inputBadge.webhookUrl")}{" "}
        <Badge variant="secondary" className="ml-auto">
          {t("visitor.beta")}
        </Badge>
      </FieldLabel>
      <Input
        id="input-badge"
        type="url"
        placeholder="https://api.example.com/webhook"
      />
    </Field>
  )
}
