"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import {
  Field,
  FieldDescription,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/styles/radix-nova/ui/field"
import { RadioGroup, RadioGroupItem } from "@/styles/radix-nova/ui/radio-group"

export function RadioGroupInvalid() {
  const { t } = useTranslations()
  return (
    <FieldSet className="w-full max-w-xs">
      <FieldLegend variant="label">{t("examples.shared.notificationPreferences")}</FieldLegend>
      <FieldDescription>
        {t("visitor.chooseHowYouWantToReceive")}
      </FieldDescription>
      <RadioGroup defaultValue="email">
        <Field orientation="horizontal" data-invalid>
          <RadioGroupItem value="email" id="invalid-email" aria-invalid />
          <FieldLabel htmlFor="invalid-email" className="font-normal">
            {t("visitor.emailOnly")}
          </FieldLabel>
        </Field>
        <Field orientation="horizontal" data-invalid>
          <RadioGroupItem value="sms" id="invalid-sms" aria-invalid />
          <FieldLabel htmlFor="invalid-sms" className="font-normal">
            {t("visitor.smsOnly")}
          </FieldLabel>
        </Field>
        <Field orientation="horizontal" data-invalid>
          <RadioGroupItem value="both" id="invalid-both" aria-invalid />
          <FieldLabel htmlFor="invalid-both" className="font-normal">
            {t("visitor.bothEmailSms")}
          </FieldLabel>
        </Field>
      </RadioGroup>
    </FieldSet>
  )
}
