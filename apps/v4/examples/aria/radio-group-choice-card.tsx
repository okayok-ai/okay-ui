"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
  FieldTitle,
} from "@/styles/aria-nova/ui/field"
import { RadioGroup, RadioGroupItem } from "@/styles/aria-nova/ui/radio-group"

export function RadioGroupChoiceCard() {
  const { t } = useTranslations()
  return (
    <RadioGroup aria-label={t("examples.radioGroup.plans")} defaultValue="plus" className="max-w-sm">
      <FieldLabel htmlFor="plus-plan">
        <Field orientation="horizontal">
          <FieldContent>
            <FieldTitle>{t("examples.radioGroup.plus")}</FieldTitle>
            <FieldDescription>
              {t("visitor.forIndividualsAndSmallTeams")}
            </FieldDescription>
          </FieldContent>
          <RadioGroupItem value="plus" id="plus-plan" />
        </Field>
      </FieldLabel>
      <FieldLabel htmlFor="pro-plan">
        <Field orientation="horizontal">
          <FieldContent>
            <FieldTitle>{t("examples.radioGroup.pro")}</FieldTitle>
            <FieldDescription>{t("examples.radioGroup.forGrowingBusinesses")}</FieldDescription>
          </FieldContent>
          <RadioGroupItem value="pro" id="pro-plan" />
        </Field>
      </FieldLabel>
      <FieldLabel htmlFor="enterprise-plan">
        <Field orientation="horizontal">
          <FieldContent>
            <FieldTitle>{t("examples.radioGroup.enterprise")}</FieldTitle>
            <FieldDescription>
              {t("visitor.forLargeTeamsAndEnterprises")}
            </FieldDescription>
          </FieldContent>
          <RadioGroupItem value="enterprise" id="enterprise-plan" />
        </Field>
      </FieldLabel>
    </RadioGroup>
  )
}
