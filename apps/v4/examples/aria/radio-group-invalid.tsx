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

export function RadioGroupInvalid() {
  const { t } = useTranslations()
  return (
    <FieldSet className="w-full max-w-xs">
      <FieldLegend variant="label">{t("examples.shared.notificationPreferences")}</FieldLegend>
      <FieldDescription>
        {t("visitor.chooseHowYouWantToReceive")}
      </FieldDescription>
      <RadioGroup
        aria-label={t("examples.shared.notificationPreferences")}
        defaultValue="email"
        isInvalid
      >
        <Field orientation="horizontal" data-invalid>
          <RadioGroupItem value="email" id="invalid-email" />
          <FieldLabel htmlFor="invalid-email" className="font-normal">
            {t("visitor.emailOnly")}
          </FieldLabel>
        </Field>
        <Field orientation="horizontal" data-invalid>
          <RadioGroupItem value="sms" id="invalid-sms" />
          <FieldLabel htmlFor="invalid-sms" className="font-normal">
            {t("visitor.smsOnly")}
          </FieldLabel>
        </Field>
        <Field orientation="horizontal" data-invalid>
          <RadioGroupItem value="both" id="invalid-both" />
          <FieldLabel htmlFor="invalid-both" className="font-normal">
            {t("visitor.bothEmailSms")}
          </FieldLabel>
        </Field>
      </RadioGroup>
    </FieldSet>
  )
}
