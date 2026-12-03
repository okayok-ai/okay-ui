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
          {t("visitor.defaultNoInputGroup")}
        </FieldLabel>
        <Input placeholder={t("examples.inputGroup.placeholder")} id="input-default-01" />
      </Field>
      <Field>
        <FieldLabel htmlFor="input-group-02">{t("examples.inputGroup.inputGroup")}</FieldLabel>
        <InputGroup>
          <InputGroupInput id="input-group-02" placeholder={t("examples.inputGroup.placeholder")} />
        </InputGroup>
      </Field>
      <Field data-disabled="true">
        <FieldLabel htmlFor="input-disabled-03">{t("examples.disabled")}</FieldLabel>
        <InputGroup>
          <InputGroupInput
            id="input-disabled-03"
            placeholder={t("examples.inputGroup.thisFieldIsDisabled")}
            disabled
          />
        </InputGroup>
      </Field>
      <Field data-invalid="true">
        <FieldLabel htmlFor="input-invalid-04">{t("examples.inputGroup.invalid")}</FieldLabel>
        <InputGroup>
          <InputGroupInput
            id="input-invalid-04"
            placeholder={t("examples.inputGroup.thisFieldIsInvalid")}
            aria-invalid="true"
          />
        </InputGroup>
      </Field>
    </FieldGroup>
  )
}
