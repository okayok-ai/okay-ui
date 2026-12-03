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
              Free Plan
            </FieldLabel>
          </Field>
          <Field orientation="horizontal">
            <RadioGroupItem value="pro" id="radio-pro" />
            <FieldLabel htmlFor="radio-pro" className="font-normal">
              Pro Plan
            </FieldLabel>
          </Field>
          <Field orientation="horizontal">
            <RadioGroupItem value="enterprise" id="radio-enterprise" />
            <FieldLabel htmlFor="radio-enterprise" className="font-normal">
              Enterprise
            </FieldLabel>
          </Field>
        </RadioGroup>
      </FieldSet>
      <FieldSet>
        <FieldLegend variant="label">{t("examples.p186a5bef")}</FieldLegend>
        <FieldDescription>
          Choose your preferred battery level.
        </FieldDescription>
        <RadioGroup aria-label={t("examples.p186a5bef")}>
          <Field orientation="horizontal">
            <RadioGroupItem value="high" id="battery-high" />
            <FieldLabel htmlFor="battery-high">{t("examples.pb1a5954a")}</FieldLabel>
          </Field>
          <Field orientation="horizontal">
            <RadioGroupItem value="medium" id="battery-medium" />
            <FieldLabel htmlFor="battery-medium">{t("examples.pd404968e")}</FieldLabel>
          </Field>
          <Field orientation="horizontal">
            <RadioGroupItem value="low" id="battery-low" />
            <FieldLabel htmlFor="battery-low">{t("examples.pa124947c")}</FieldLabel>
          </Field>
        </RadioGroup>
      </FieldSet>
      <RadioGroup aria-label={t("examples.pf25ce1b8")} className="gap-6">
        <Field orientation="horizontal">
          <RadioGroupItem value="option1" id="radio-content-1" />
          <FieldContent>
            <FieldLabel htmlFor="radio-content-1">{t("examples.p83c7572b")}</FieldLabel>
            <FieldDescription>
              Enable Touch ID to quickly unlock your device.
            </FieldDescription>
          </FieldContent>
        </Field>
        <Field orientation="horizontal">
          <RadioGroupItem value="option2" id="radio-content-2" />
          <FieldContent>
            <FieldLabel htmlFor="radio-content-2">
              Enable Touch ID and Face ID to make it even faster to unlock your
              device. This is a long label to test the layout.
            </FieldLabel>
            <FieldDescription>
              Enable Touch ID to quickly unlock your device.
            </FieldDescription>
          </FieldContent>
        </Field>
      </RadioGroup>
      <RadioGroup aria-label={t("examples.pf25ce1b8")} className="gap-3">
        <FieldLabel htmlFor="radio-title-1">
          <Field orientation="horizontal">
            <RadioGroupItem value="title1" id="radio-title-1" />
            <FieldContent>
              <FieldTitle>{t("examples.p83c7572b")}</FieldTitle>
              <FieldDescription>
                Enable Touch ID to quickly unlock your device.
              </FieldDescription>
            </FieldContent>
          </Field>
        </FieldLabel>
        <FieldLabel htmlFor="radio-title-2">
          <Field orientation="horizontal">
            <RadioGroupItem value="title2" id="radio-title-2" />
            <FieldContent>
              <FieldTitle>
                Enable Touch ID and Face ID to make it even faster to unlock
                your device. This is a long label to test the layout.
              </FieldTitle>
              <FieldDescription>
                Enable Touch ID to quickly unlock your device.
              </FieldDescription>
            </FieldContent>
          </Field>
        </FieldLabel>
      </RadioGroup>
      <FieldSet>
        <FieldLegend variant="label">{t("examples.p5803fd4a")}</FieldLegend>
        <RadioGroup aria-label={t("examples.p5803fd4a")} isInvalid>
          <Field data-invalid orientation="horizontal">
            <RadioGroupItem value="invalid1" id="radio-invalid-1" />
            <FieldLabel htmlFor="radio-invalid-1">{t("examples.p23496d2a")}</FieldLabel>
          </Field>
          <Field data-invalid orientation="horizontal">
            <RadioGroupItem value="invalid2" id="radio-invalid-2" />
            <FieldLabel htmlFor="radio-invalid-2">{t("examples.pb00f69d6")}</FieldLabel>
          </Field>
        </RadioGroup>
      </FieldSet>
      <FieldSet>
        <FieldLegend variant="label">{t("examples.pb2c4ae87")}</FieldLegend>
        <RadioGroup aria-label={t("examples.pb2c4ae87")} isDisabled>
          <Field data-disabled orientation="horizontal">
            <RadioGroupItem
              value="disabled1"
              id="radio-disabled-1"
              isDisabled
            />
            <FieldLabel htmlFor="radio-disabled-1">
              Disabled Option 1
            </FieldLabel>
          </Field>
          <Field data-disabled orientation="horizontal">
            <RadioGroupItem
              value="disabled2"
              id="radio-disabled-2"
              isDisabled
            />
            <FieldLabel htmlFor="radio-disabled-2">
              Disabled Option 2
            </FieldLabel>
          </Field>
        </RadioGroup>
      </FieldSet>
    </FieldGroup>
  )
}
