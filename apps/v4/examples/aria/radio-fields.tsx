"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
  FieldTitle,
} from "@/styles/aria-nova/ui/field"
import { RadioGroup, RadioGroupItem } from "@/styles/aria-nova/ui/radio-group"

export function RadioFields() {
  const { t } = useTranslations()

  return (
    <FieldGroup>
      <FieldSet>
        <FieldLegend variant="label">{t("examples.subscriptionPlan")}</FieldLegend>
        <RadioGroup aria-label={t("examples.subscriptionPlan")} defaultValue="free">
          <Field orientation="horizontal">
            <RadioGroupItem value="free" id="radio-free" />
            <FieldLabel htmlFor="radio-free" className="font-normal">
              {t("visitor.freePlan")}
            </FieldLabel>
          </Field>
          <Field orientation="horizontal">
            <RadioGroupItem value="pro" id="radio-pro" />
            <FieldLabel htmlFor="radio-pro" className="font-normal">
              {t("visitor.proPlan")}
            </FieldLabel>
          </Field>
          <Field orientation="horizontal">
            <RadioGroupItem value="enterprise" id="radio-enterprise" />
            <FieldLabel htmlFor="radio-enterprise" className="font-normal">
              {t("examples.radioGroup.enterprise")}
            </FieldLabel>
          </Field>
        </RadioGroup>
      </FieldSet>
      <FieldSet>
        <FieldLegend variant="label">{t("examples.radio.batteryLevel")}</FieldLegend>
        <FieldDescription>
          {t("visitor.chooseYourPreferredBatteryLevel")}
        </FieldDescription>
        <RadioGroup aria-label={t("examples.radio.batteryLevel")}>
          <Field orientation="horizontal">
            <RadioGroupItem value="high" id="battery-high" />
            <FieldLabel htmlFor="battery-high">{t("examples.radio.high")}</FieldLabel>
          </Field>
          <Field orientation="horizontal">
            <RadioGroupItem value="medium" id="battery-medium" />
            <FieldLabel htmlFor="battery-medium">{t("examples.shared.medium")}</FieldLabel>
          </Field>
          <Field orientation="horizontal">
            <RadioGroupItem value="low" id="battery-low" />
            <FieldLabel htmlFor="battery-low">{t("examples.radio.low")}</FieldLabel>
          </Field>
        </RadioGroup>
      </FieldSet>
      <RadioGroup aria-label={t("examples.shared.security")} className="gap-6">
        <Field orientation="horizontal">
          <RadioGroupItem value="option1" id="radio-content-1" />
          <FieldContent>
            <FieldLabel htmlFor="radio-content-1">{t("examples.radio.enableTouchId")}</FieldLabel>
            <FieldDescription>
              {t("visitor.enableTouchIdToQuicklyUnlock")}
            </FieldDescription>
          </FieldContent>
        </Field>
        <Field orientation="horizontal">
          <RadioGroupItem value="option2" id="radio-content-2" />
          <FieldContent>
            <FieldLabel htmlFor="radio-content-2">
              {t("visitor.enableTouchIdAndFaceId")}
            </FieldLabel>
            <FieldDescription>
              {t("visitor.enableTouchIdToQuicklyUnlock")}
            </FieldDescription>
          </FieldContent>
        </Field>
      </RadioGroup>
      <RadioGroup aria-label={t("examples.shared.security")} className="gap-3">
        <FieldLabel htmlFor="radio-title-1">
          <Field orientation="horizontal">
            <RadioGroupItem value="title1" id="radio-title-1" />
            <FieldContent>
              <FieldTitle>{t("examples.radio.enableTouchId")}</FieldTitle>
              <FieldDescription>
                {t("visitor.enableTouchIdToQuicklyUnlock")}
              </FieldDescription>
            </FieldContent>
          </Field>
        </FieldLabel>
        <FieldLabel htmlFor="radio-title-2">
          <Field orientation="horizontal">
            <RadioGroupItem value="title2" id="radio-title-2" />
            <FieldContent>
              <FieldTitle>
                {t("visitor.enableTouchIdAndFaceId")}
              </FieldTitle>
              <FieldDescription>
                {t("visitor.enableTouchIdToQuicklyUnlock")}
              </FieldDescription>
            </FieldContent>
          </Field>
        </FieldLabel>
      </RadioGroup>
      <FieldSet>
        <FieldLegend variant="label">{t("examples.radio.invalidRadioGroup")}</FieldLegend>
        <RadioGroup aria-label={t("examples.radio.invalidRadioGroup")} isInvalid>
          <Field data-invalid orientation="horizontal">
            <RadioGroupItem value="invalid1" id="radio-invalid-1" />
            <FieldLabel htmlFor="radio-invalid-1">{t("examples.radio.invalidOption1")}</FieldLabel>
          </Field>
          <Field data-invalid orientation="horizontal">
            <RadioGroupItem value="invalid2" id="radio-invalid-2" />
            <FieldLabel htmlFor="radio-invalid-2">{t("examples.radio.invalidOption2")}</FieldLabel>
          </Field>
        </RadioGroup>
      </FieldSet>
      <FieldSet>
        <FieldLegend variant="label">{t("examples.radio.disabledRadioGroup")}</FieldLegend>
        <RadioGroup aria-label={t("examples.radio.disabledRadioGroup")} isDisabled>
          <Field data-disabled orientation="horizontal">
            <RadioGroupItem
              value="disabled1"
              id="radio-disabled-1"
              isDisabled
            />
            <FieldLabel htmlFor="radio-disabled-1">
              {t("visitor.disabledOption1")}
            </FieldLabel>
          </Field>
          <Field data-disabled orientation="horizontal">
            <RadioGroupItem
              value="disabled2"
              id="radio-disabled-2"
              isDisabled
            />
            <FieldLabel htmlFor="radio-disabled-2">
              {t("visitor.disabledOption2")}
            </FieldLabel>
          </Field>
        </RadioGroup>
      </FieldSet>
    </FieldGroup>
  )
}
