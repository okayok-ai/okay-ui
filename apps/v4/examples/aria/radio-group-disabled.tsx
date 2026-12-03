"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Field, FieldLabel } from "@/styles/aria-nova/ui/field"
import { RadioGroup, RadioGroupItem } from "@/styles/aria-nova/ui/radio-group"

export function RadioGroupDisabled() {
  const { t } = useTranslations()

  return (
    <RadioGroup aria-label={t("examples.radioGroup.radios")} defaultValue="option2" className="w-fit">
      <Field orientation="horizontal" data-disabled>
        <RadioGroupItem value="option1" id="disabled-1" isDisabled />
        <FieldLabel htmlFor="disabled-1" className="font-normal">
          {t("examples.disabled")}</FieldLabel>
      </Field>
      <Field orientation="horizontal">
        <RadioGroupItem value="option2" id="disabled-2" />
        <FieldLabel htmlFor="disabled-2" className="font-normal">
          {t("visitor.option2")}
        </FieldLabel>
      </Field>
      <Field orientation="horizontal">
        <RadioGroupItem value="option3" id="disabled-3" />
        <FieldLabel htmlFor="disabled-3" className="font-normal">
          {t("visitor.option3")}
        </FieldLabel>
      </Field>
    </RadioGroup>
  )
}
