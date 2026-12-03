"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import {
  Field,
  FieldDescription,
  FieldLabel,
} from "@/styles/base-nova/ui/field"
import { Input } from "@/styles/base-nova/ui/input"

export function InputField() {
  const { t } = useTranslations()

  return (
    <Field>
      <FieldLabel htmlFor="input-field-username">{t("examples.username")}</FieldLabel>
      <Input
        id="input-field-username"
        type="text"
        placeholder={t("examples.input.enterYourUsername")}
      />
      <FieldDescription>
        {t("visitor.chooseAUniqueUsernameForYour")}
      </FieldDescription>
    </Field>
  )
}
