"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Field, FieldGroup, FieldLabel } from "@/styles/radix-nova/ui/field"
import { Input } from "@/styles/radix-nova/ui/input"
import { InputGroup, InputGroupInput } from "@/styles/radix-nova/ui/input-group"

export function InputGroupBasic() {
  const { t } = useTranslations()

  return (
    <FieldGroup>
      <Field>
        <FieldLabel htmlFor="input-default-01">
          Default (No Input Group)
        </FieldLabel>
        <Input placeholder={t("examples.ped212fa1")} id="input-default-01" />
      </Field>
      <Field>
        <FieldLabel htmlFor="input-group-02">{t("examples.p96038a1d")}</FieldLabel>
        <InputGroup>
          <InputGroupInput id="input-group-02" placeholder={t("examples.ped212fa1")} />
        </InputGroup>
      </Field>
      <Field data-disabled="true">
        <FieldLabel htmlFor="input-disabled-03">{t("examples.disabled")}</FieldLabel>
        <InputGroup>
          <InputGroupInput
            id="input-disabled-03"
            placeholder={t("examples.p5b6113cf")}
            disabled
          />
        </InputGroup>
      </Field>
      <Field data-invalid="true">
        <FieldLabel htmlFor="input-invalid-04">{t("examples.p54e07aad")}</FieldLabel>
        <InputGroup>
          <InputGroupInput
            id="input-invalid-04"
            placeholder={t("examples.p31f7cfc5")}
            aria-invalid="true"
          />
        </InputGroup>
      </Field>
    </FieldGroup>
  )
}
