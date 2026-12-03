"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import {
  Field,
  FieldDescription,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/styles/aria-nova/ui/field"
import { RadioGroup, RadioGroupItem } from "@/styles/aria-nova/ui/radio-group"

export function RadioGroupFieldset() {
  const { t } = useTranslations()

  return (
    <FieldSet className="w-full max-w-xs">
      <FieldLegend variant="label">{t("examples.subscriptionPlan")}</FieldLegend>
      <FieldDescription>
        {t("visitor.yearlyAndLifetimePlansOfferSignificant")}
      </FieldDescription>
      <RadioGroup aria-label={t("examples.subscriptionPlan")} defaultValue="monthly">
        <Field orientation="horizontal">
          <RadioGroupItem value="monthly" id="plan-monthly" />
          <FieldLabel htmlFor="plan-monthly" className="font-normal">
            {t("visitor.monthly999Month")}
          </FieldLabel>
        </Field>
        <Field orientation="horizontal">
          <RadioGroupItem value="yearly" id="plan-yearly" />
          <FieldLabel htmlFor="plan-yearly" className="font-normal">
            {t("visitor.yearly9999Year")}
          </FieldLabel>
        </Field>
        <Field orientation="horizontal">
          <RadioGroupItem value="lifetime" id="plan-lifetime" />
          <FieldLabel htmlFor="plan-lifetime" className="font-normal">
            {t("visitor.lifetime29999")}
          </FieldLabel>
        </Field>
      </RadioGroup>
    </FieldSet>
  )
}
