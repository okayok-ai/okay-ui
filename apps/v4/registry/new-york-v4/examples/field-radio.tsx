"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import {
  Field,
  FieldDescription,
  FieldLabel,
  FieldSet,
} from "@/registry/new-york-v4/ui/field"
import {
  RadioGroup,
  RadioGroupItem,
} from "@/registry/new-york-v4/ui/radio-group"

export default function FieldRadio() {
  const { t } = useTranslations()

  return (
    <div className="w-full max-w-md">
      <FieldSet>
        <FieldLabel>{t("examples.subscriptionPlan")}</FieldLabel>
        <FieldDescription>
          {t("visitor.yearlyAndLifetimePlansOfferSignificant")}
        </FieldDescription>
        <RadioGroup defaultValue="monthly">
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
    </div>
  )
}
