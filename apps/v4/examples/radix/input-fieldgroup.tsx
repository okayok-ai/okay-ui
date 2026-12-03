"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Button } from "@/styles/radix-nova/ui/button"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/styles/radix-nova/ui/field"
import { Input } from "@/styles/radix-nova/ui/input"

export function InputFieldgroup() {
  const { t } = useTranslations()

  return (
    <FieldGroup>
      <Field>
        <FieldLabel htmlFor="fieldgroup-name">{t("examples.name")}</FieldLabel>
        <Input id="fieldgroup-name" placeholder="Jordan Lee" />
      </Field>
      <Field>
        <FieldLabel htmlFor="fieldgroup-email">{t("examples.email")}</FieldLabel>
        <Input
          id="fieldgroup-email"
          type="email"
          placeholder="name@example.com"
        />
        <FieldDescription>
          {t("visitor.weLlSendUpdatesToThis")}
        </FieldDescription>
      </Field>
      <Field orientation="horizontal">
        <Button type="reset" variant="outline">
          {t("create.reset")}</Button>
        <Button type="submit">{t("examples.submit")}</Button>
      </Field>
    </FieldGroup>
  )
}
