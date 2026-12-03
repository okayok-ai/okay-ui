"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
} from "@/styles/aria-nova/ui/field"
import { RadioGroup, RadioGroupItem } from "@/styles/aria-nova/ui/radio-group"

export function RadioGroupDescription() {
  const { t } = useTranslations()

  return (
    <RadioGroup
      aria-label={t("examples.radioGroup.density")}
      defaultValue="comfortable"
      className="w-fit"
    >
      <Field orientation="horizontal">
        <RadioGroupItem value="default" id="desc-r1" />
        <FieldContent>
          <FieldLabel htmlFor="desc-r1">{t("create.default")}</FieldLabel>
          <FieldDescription>
            {t("visitor.standardSpacingForMostUseCases")}
          </FieldDescription>
        </FieldContent>
      </Field>
      <Field orientation="horizontal">
        <RadioGroupItem value="comfortable" id="desc-r2" />
        <FieldContent>
          <FieldLabel htmlFor="desc-r2">{t("examples.radioGroup.comfortable")}</FieldLabel>
          <FieldDescription>{t("examples.radioGroup.moreSpaceBetweenElements")}</FieldDescription>
        </FieldContent>
      </Field>
      <Field orientation="horizontal">
        <RadioGroupItem value="compact" id="desc-r3" />
        <FieldContent>
          <FieldLabel htmlFor="desc-r3">{t("examples.radioGroup.compact")}</FieldLabel>
          <FieldDescription>
            {t("visitor.minimalSpacingForDenseLayouts")}
          </FieldDescription>
        </FieldContent>
      </Field>
    </RadioGroup>
  )
}
