"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { fillMessage } from "@/lib/i18n/messages"

import { useState } from "react"
import { REGEXP_ONLY_DIGITS } from "input-otp"

import {
  Example,
  ExampleWrapper,
} from "@/registry/bases/base/components/example"
import { Badge } from "@/registry/bases/base/ui/badge"
import { Checkbox } from "@/registry/bases/base/ui/checkbox"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
  FieldTitle,
} from "@/registry/bases/base/ui/field"
import { Input } from "@/registry/bases/base/ui/input"
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/registry/bases/base/ui/input-otp"
import {
  NativeSelect,
  NativeSelectOptGroup,
  NativeSelectOption,
} from "@/registry/bases/base/ui/native-select"
import {
  RadioGroup,
  RadioGroupItem,
} from "@/registry/bases/base/ui/radio-group"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/registry/bases/base/ui/select"
import { Slider } from "@/registry/bases/base/ui/slider"
import { Switch } from "@/registry/bases/base/ui/switch"
import { Textarea } from "@/registry/bases/base/ui/textarea"

export default function FieldExample() {
  return (
    <ExampleWrapper>
      <InputFields />
      <TextareaFields />
      <SelectFields />
      <CheckboxFields />
      <RadioFields />
      <SwitchFields />
      <SliderFields />
      <NativeSelectFields />
      <InputOTPFields />
      <HorizontalFields />
    </ExampleWrapper>
  )
}

function InputFields() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.heading.h163")}>
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="input-basic">{t("examples.more.m098")}</FieldLabel>
          <Input id="input-basic" placeholder={t("examples.input.enterText")} />
        </Field>
        <Field>
          <FieldLabel htmlFor="input-with-desc">
            {t("examples.phrase.p061")}
          </FieldLabel>
          <Input id="input-with-desc" placeholder={t("examples.input.enterYourUsername")} />
          <FieldDescription>
            {t("visitor.chooseAUniqueUsernameForYour")}
          </FieldDescription>
        </Field>
        <Field>
          <FieldLabel htmlFor="input-desc-first">{t("examples.item.emailAddress")}</FieldLabel>
          <FieldDescription>
            {t("examples.item.neverShareEmail")}
          </FieldDescription>
          <Input
            id="input-desc-first"
            type="email"
            placeholder="email@example.com"
          />
        </Field>
        <Field>
          <FieldLabel htmlFor="input-required">
            {t("examples.field.requiredField")} <span className="text-destructive">*</span>
          </FieldLabel>
          <Input
            id="input-required"
            placeholder={t("examples.input.thisFieldIsRequired")}
            required
          />
          <FieldDescription>{t("examples.input.fieldMustFilledOut")}</FieldDescription>
        </Field>
        <Field>
          <FieldLabel htmlFor="input-disabled">{t("examples.more.m099")}</FieldLabel>
          <Input id="input-disabled" placeholder={t("examples.aria.a001")} disabled />
          <FieldDescription>{t("examples.input.fieldCurrentlyDisabled")}</FieldDescription>
        </Field>
        <Field>
          <FieldLabel htmlFor="input-badge">
            {t("examples.field.inputWithBadge")}{" "}
            <Badge variant="secondary" className="ml-auto">
              {t("examples.field.recommended")}
            </Badge>
          </FieldLabel>
          <Input id="input-badge" placeholder={t("examples.aria.a010")} />
        </Field>
        <Field data-invalid>
          <FieldLabel htmlFor="input-invalid">{t("examples.input.invalidInput")}</FieldLabel>
          <Input
            id="input-invalid"
            placeholder={t("examples.phrase.p069")}
            aria-invalid
          />
          <FieldDescription>
            {t("visitor.thisFieldContainsValidationErrors")}
          </FieldDescription>
        </Field>
        <Field data-disabled>
          <FieldLabel htmlFor="input-disabled-field">{t("examples.item.disabledField")}</FieldLabel>
          <Input id="input-disabled-field" placeholder={t("examples.aria.a001")} disabled />
          <FieldDescription>{t("examples.input.fieldCurrentlyDisabled")}</FieldDescription>
        </Field>
      </FieldGroup>
    </Example>
  )
}

function TextareaFields() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.heading.h164")}>
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="textarea-basic">{t("examples.more.m100")}</FieldLabel>
          <Textarea id="textarea-basic" placeholder={t("examples.inputGroup.enterYourMessage")} />
        </Field>
        <Field>
          <FieldLabel htmlFor="textarea-comments">{t("visitor.comments")}</FieldLabel>
          <Textarea
            id="textarea-comments"
            placeholder={t("examples.inputGroup.shareYourThoughts")}
            className="min-h-[100px]"
          />
          <FieldDescription>{t("examples.more.m101")}</FieldDescription>
        </Field>
        <Field>
          <FieldLabel htmlFor="textarea-bio">{t("ui.githubProfile.bio")}</FieldLabel>
          <FieldDescription>
            {t("examples.phrase.p062")}
          </FieldDescription>
          <Textarea
            id="textarea-bio"
            placeholder={t("examples.field.iAmA")}
            className="min-h-[120px]"
          />
        </Field>
        <Field>
          <FieldLabel htmlFor="textarea-desc-after">{t("examples.message")}</FieldLabel>
          <Textarea id="textarea-desc-after" placeholder={t("examples.inputGroup.enterYourMessage")} />
          <FieldDescription>
            {t("examples.phrase.p063")}
          </FieldDescription>
        </Field>
        <Field data-invalid>
          <FieldLabel htmlFor="textarea-invalid">{t("examples.more.m102")}</FieldLabel>
          <Textarea
            id="textarea-invalid"
            placeholder={t("examples.phrase.p069")}
            aria-invalid
          />
          <FieldDescription>
            {t("visitor.thisFieldContainsValidationErrors")}
          </FieldDescription>
        </Field>
        <Field data-disabled>
          <FieldLabel htmlFor="textarea-disabled-field">
            {t("examples.item.disabledField")}
          </FieldLabel>
          <Textarea
            id="textarea-disabled-field"
            placeholder={t("examples.aria.a001")}
            disabled
          />
          <FieldDescription>{t("examples.input.fieldCurrentlyDisabled")}</FieldDescription>
        </Field>
      </FieldGroup>
    </Example>
  )
}

function SelectFields() {
  const { t } = useTranslations()
  const basicItems = [
    { label: t("examples.more.m105"), value: null },
    { label: t("examples.item.option1"), value: "option1" },
    { label: t("visitor.option2"), value: "option2" },
    { label: t("visitor.option3"), value: "option3" },
  ]
  const countryItems = [
    { label: t("examples.phrase.p065"), value: null },
    { label: t("examples.input.unitedStates"), value: "us" },
    { label: t("examples.input.unitedKingdom"), value: "uk" },
    { label: t("examples.input.canada"), value: "ca" },
  ]
  const timezoneItems = [
    { label: t("examples.more.m106"), value: null },
    { label: "UTC", value: "utc" },
    { label: t("examples.more.m009"), value: "est" },
    { label: t("examples.more.m010"), value: "pst" },
  ]
  const invalidItems = [
    { label: t("examples.phrase.p069"), value: null },
    { label: t("examples.item.option1"), value: "option1" },
    { label: t("visitor.option2"), value: "option2" },
    { label: t("visitor.option3"), value: "option3" },
  ]
  const disabledItems = [
    { label: t("examples.more.m108"), value: null },
    { label: t("examples.item.option1"), value: "option1" },
    { label: t("visitor.option2"), value: "option2" },
    { label: t("visitor.option3"), value: "option3" },
  ]

  return (
    <Example title={t("examples.heading.h165")}>
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="select-basic">{t("examples.more.m103")}</FieldLabel>
          <Select items={basicItems}>
            <SelectTrigger id="select-basic">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {basicItems.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </Field>
        <Field>
          <FieldLabel htmlFor="select-country">{t("examples.shared.country")}</FieldLabel>
          <Select items={countryItems}>
            <SelectTrigger id="select-country">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {countryItems.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
          <FieldDescription>
            {t("examples.item.selectResidence")}
          </FieldDescription>
        </Field>
        <Field>
          <FieldLabel htmlFor="select-timezone">{t("examples.combobox.timezone")}</FieldLabel>
          <FieldDescription>
            {t("examples.item.chooseTimezone")}
          </FieldDescription>
          <Select items={timezoneItems}>
            <SelectTrigger id="select-timezone">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {timezoneItems.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </Field>
        <Field data-invalid>
          <FieldLabel htmlFor="select-invalid">{t("examples.more.m104")}</FieldLabel>
          <Select items={invalidItems}>
            <SelectTrigger id="select-invalid" aria-invalid>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {invalidItems.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
          <FieldDescription>
            {t("visitor.thisFieldContainsValidationErrors")}
          </FieldDescription>
        </Field>
        <Field data-disabled>
          <FieldLabel htmlFor="select-disabled-field">
            {t("examples.item.disabledField")}
          </FieldLabel>
          <Select items={disabledItems} disabled>
            <SelectTrigger id="select-disabled-field">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {disabledItems.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
          <FieldDescription>{t("examples.input.fieldCurrentlyDisabled")}</FieldDescription>
        </Field>
      </FieldGroup>
    </Example>
  )
}

function NativeSelectFields() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.heading.h166")}>
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="native-select-basic">
            {t("examples.phrase.p064")}
          </FieldLabel>
          <NativeSelect id="native-select-basic">
            <NativeSelectOption value="">{t("examples.more.m105")}</NativeSelectOption>
            <NativeSelectOption value="option1">{t("examples.item.option1")}</NativeSelectOption>
            <NativeSelectOption value="option2">{t("visitor.option2")}</NativeSelectOption>
            <NativeSelectOption value="option3">{t("visitor.option3")}</NativeSelectOption>
          </NativeSelect>
        </Field>
        <Field>
          <FieldLabel htmlFor="native-select-country">{t("examples.shared.country")}</FieldLabel>
          <NativeSelect id="native-select-country">
            <NativeSelectOption value="">
              {t("examples.phrase.p065")}
            </NativeSelectOption>
            <NativeSelectOption value="us">{t("examples.input.unitedStates")}</NativeSelectOption>
            <NativeSelectOption value="uk">{t("examples.input.unitedKingdom")}</NativeSelectOption>
            <NativeSelectOption value="ca">{t("examples.input.canada")}</NativeSelectOption>
          </NativeSelect>
          <FieldDescription>
            {t("examples.item.selectResidence")}
          </FieldDescription>
        </Field>
        <Field>
          <FieldLabel htmlFor="native-select-timezone">{t("examples.combobox.timezone")}</FieldLabel>
          <FieldDescription>
            {t("examples.item.chooseTimezone")}
          </FieldDescription>
          <NativeSelect id="native-select-timezone">
            <NativeSelectOption value="">{t("examples.more.m106")}</NativeSelectOption>
            <NativeSelectOption value="utc">UTC</NativeSelectOption>
            <NativeSelectOption value="est">{t("examples.more.m009")}</NativeSelectOption>
            <NativeSelectOption value="pst">{t("examples.more.m010")}</NativeSelectOption>
          </NativeSelect>
        </Field>
        <Field>
          <FieldLabel htmlFor="native-select-grouped">
            {t("examples.phrase.p066")}
          </FieldLabel>
          <NativeSelect id="native-select-grouped">
            <NativeSelectOption value="">{t("examples.more.m107")}</NativeSelectOption>
            <NativeSelectOptGroup label={t("examples.select.northAmerica")}>
              <NativeSelectOption value="us">{t("examples.input.unitedStates")}</NativeSelectOption>
              <NativeSelectOption value="ca">{t("examples.input.canada")}</NativeSelectOption>
              <NativeSelectOption value="mx">{t("examples.country.mexico")}</NativeSelectOption>
            </NativeSelectOptGroup>
            <NativeSelectOptGroup label={t("examples.aria.a011")}>
              <NativeSelectOption value="uk">{t("examples.input.unitedKingdom")}</NativeSelectOption>
              <NativeSelectOption value="fr">{t("examples.country.france")}</NativeSelectOption>
              <NativeSelectOption value="de">{t("examples.country.germany")}</NativeSelectOption>
            </NativeSelectOptGroup>
          </NativeSelect>
          <FieldDescription>
            {t("examples.phrase.p067")}
          </FieldDescription>
        </Field>
        <Field data-invalid>
          <FieldLabel htmlFor="native-select-invalid">
            {t("examples.phrase.p068")}
          </FieldLabel>
          <NativeSelect id="native-select-invalid" aria-invalid>
            <NativeSelectOption value="">
              {t("examples.phrase.p069")}
            </NativeSelectOption>
            <NativeSelectOption value="option1">{t("examples.item.option1")}</NativeSelectOption>
            <NativeSelectOption value="option2">{t("visitor.option2")}</NativeSelectOption>
            <NativeSelectOption value="option3">{t("visitor.option3")}</NativeSelectOption>
          </NativeSelect>
          <FieldDescription>
            {t("visitor.thisFieldContainsValidationErrors")}
          </FieldDescription>
        </Field>
        <Field data-disabled>
          <FieldLabel htmlFor="native-select-disabled-field">
            {t("examples.item.disabledField")}
          </FieldLabel>
          <NativeSelect id="native-select-disabled-field" disabled>
            <NativeSelectOption value="">{t("examples.more.m108")}</NativeSelectOption>
            <NativeSelectOption value="option1">{t("examples.item.option1")}</NativeSelectOption>
            <NativeSelectOption value="option2">{t("visitor.option2")}</NativeSelectOption>
            <NativeSelectOption value="option3">{t("visitor.option3")}</NativeSelectOption>
          </NativeSelect>
          <FieldDescription>{t("examples.input.fieldCurrentlyDisabled")}</FieldDescription>
        </Field>
      </FieldGroup>
    </Example>
  )
}

function CheckboxFields() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.heading.h167")}>
      <FieldGroup>
        <Field orientation="horizontal">
          <Checkbox id="checkbox-basic" defaultChecked />
          <FieldLabel htmlFor="checkbox-basic">
            {t("examples.phrase.p070")}
          </FieldLabel>
        </Field>
        <Field orientation="horizontal">
          <FieldLabel htmlFor="checkbox-right">
            {t("examples.shared.acceptTermsAndConditions")}
          </FieldLabel>
          <Checkbox id="checkbox-right" />
        </Field>
        <Field orientation="horizontal">
          <Checkbox id="checkbox-with-desc" />
          <FieldContent>
            <FieldLabel htmlFor="checkbox-with-desc">
              {t("examples.phrase.p071")}
            </FieldLabel>
            <FieldDescription>
              {t("examples.phrase.p072")}
            </FieldDescription>
          </FieldContent>
        </Field>
        <FieldLabel htmlFor="checkbox-with-title">
          <Field orientation="horizontal">
            <Checkbox id="checkbox-with-title" />
            <FieldContent>
              <FieldTitle>{t("examples.radio.enableTouchId")}</FieldTitle>
              <FieldDescription>
                {t("visitor.enableTouchIdToQuicklyUnlock")}
              </FieldDescription>
            </FieldContent>
          </Field>
        </FieldLabel>
        <FieldSet>
          <FieldLegend variant="label">{t("examples.status.s01")}</FieldLegend>
          <FieldDescription>
            {t("examples.phrase.p073")}
          </FieldDescription>
          <FieldGroup className="gap-3">
            <Field orientation="horizontal">
              <Checkbox id="pref-dark" />
              <FieldLabel htmlFor="pref-dark">{t("examples.more.m109")}</FieldLabel>
            </Field>
            <Field orientation="horizontal">
              <Checkbox id="pref-compact" />
              <FieldLabel htmlFor="pref-compact">{t("examples.more.m110")}</FieldLabel>
            </Field>
            <Field orientation="horizontal">
              <Checkbox id="pref-notifications" />
              <FieldLabel htmlFor="pref-notifications">
                {t("examples.enableNotifications")}
              </FieldLabel>
            </Field>
          </FieldGroup>
        </FieldSet>
        <Field data-invalid orientation="horizontal">
          <Checkbox id="checkbox-invalid" aria-invalid />
          <FieldLabel htmlFor="checkbox-invalid">{t("examples.more.m111")}</FieldLabel>
        </Field>
        <Field data-disabled orientation="horizontal">
          <Checkbox id="checkbox-disabled-field" disabled />
          <FieldLabel htmlFor="checkbox-disabled-field">
            {t("examples.phrase.p074")}
          </FieldLabel>
        </Field>
      </FieldGroup>
    </Example>
  )
}

function RadioFields() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.heading.h168")}>
      <FieldGroup>
        <FieldSet>
          <FieldLegend variant="label">{t("examples.subscriptionPlan")}</FieldLegend>
          <RadioGroup defaultValue="free">
            <Field orientation="horizontal">
              <RadioGroupItem value="free" id="radio-free" />
              <FieldLabel htmlFor="radio-free">{t("visitor.freePlan")}</FieldLabel>
            </Field>
            <Field orientation="horizontal">
              <RadioGroupItem value="pro" id="radio-pro" />
              <FieldLabel htmlFor="radio-pro">{t("visitor.proPlan")}</FieldLabel>
            </Field>
            <Field orientation="horizontal">
              <RadioGroupItem value="enterprise" id="radio-enterprise" />
              <FieldLabel htmlFor="radio-enterprise">{t("examples.radioGroup.enterprise")}</FieldLabel>
            </Field>
          </RadioGroup>
        </FieldSet>
        <FieldSet>
          <FieldLegend variant="label">{t("examples.item.batteryLevel")}</FieldLegend>
          <FieldDescription>
            {t("visitor.chooseYourPreferredBatteryLevel")}
          </FieldDescription>
          <RadioGroup>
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
        <RadioGroup className="gap-6">
          <Field orientation="horizontal">
            <RadioGroupItem value="option1" id="radio-content-1" />
            <FieldContent>
              <FieldLabel htmlFor="radio-content-1">{t("examples.radio.enableTouchId")}</FieldLabel>
              <FieldDescription>
                {t("visitor.enableTouchIdToQuicklyUnlock")}
              </FieldDescription>
            </FieldContent>
          </Field>
        </RadioGroup>
        <RadioGroup className="gap-3">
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
        </RadioGroup>
        <FieldSet>
          <FieldLegend variant="label">{t("examples.radio.invalidRadioGroup")}</FieldLegend>
          <RadioGroup>
            <Field data-invalid orientation="horizontal">
              <RadioGroupItem
                value="invalid1"
                id="radio-invalid-1"
                aria-invalid
              />
              <FieldLabel htmlFor="radio-invalid-1">
                {t("examples.radio.invalidOption1")}
              </FieldLabel>
            </Field>
            <Field data-invalid orientation="horizontal">
              <RadioGroupItem
                value="invalid2"
                id="radio-invalid-2"
                aria-invalid
              />
              <FieldLabel htmlFor="radio-invalid-2">
                {t("examples.radio.invalidOption2")}
              </FieldLabel>
            </Field>
          </RadioGroup>
        </FieldSet>
        <FieldSet>
          <FieldLegend variant="label">{t("examples.radio.disabledRadioGroup")}</FieldLegend>
          <RadioGroup disabled>
            <Field data-disabled orientation="horizontal">
              <RadioGroupItem
                value="disabled1"
                id="radio-disabled-1"
                disabled
              />
              <FieldLabel htmlFor="radio-disabled-1">
                {t("visitor.disabledOption1")}
              </FieldLabel>
            </Field>
            <Field data-disabled orientation="horizontal">
              <RadioGroupItem
                value="disabled2"
                id="radio-disabled-2"
                disabled
              />
              <FieldLabel htmlFor="radio-disabled-2">
                {t("visitor.disabledOption2")}
              </FieldLabel>
            </Field>
          </RadioGroup>
        </FieldSet>
      </FieldGroup>
    </Example>
  )
}

function SwitchFields() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.heading.h169")}>
      <FieldGroup>
        <Field orientation="horizontal">
          <FieldContent>
            <FieldLabel htmlFor="switch-airplane">{t("examples.switch.airplaneMode")}</FieldLabel>
            <FieldDescription>
              {t("examples.phrase.p075")}
            </FieldDescription>
          </FieldContent>
          <Switch id="switch-airplane" />
        </Field>
        <Field orientation="horizontal">
          <FieldLabel htmlFor="switch-dark">{t("examples.more.m112")}</FieldLabel>
          <Switch id="switch-dark" />
        </Field>
        <Field orientation="horizontal">
          <Switch id="switch-marketing" />
          <FieldContent>
            <FieldLabel htmlFor="switch-marketing">{t("examples.more.m113")}</FieldLabel>
            <FieldDescription>
              {t("examples.phrase.p076")}
            </FieldDescription>
          </FieldContent>
        </Field>
        <Field>
          <FieldLabel>{t("examples.more.m114")}</FieldLabel>
          <FieldDescription>{t("examples.more.m115")}</FieldDescription>
          <Field orientation="horizontal">
            <Switch id="switch-profile" defaultChecked />
            <FieldLabel htmlFor="switch-profile">
              {t("examples.phrase.p077")}
            </FieldLabel>
          </Field>
          <Field orientation="horizontal">
            <Switch id="switch-email" />
            <FieldLabel htmlFor="switch-email">
              {t("examples.phrase.p078")}
            </FieldLabel>
          </Field>
        </Field>
        <Field data-invalid orientation="horizontal">
          <FieldContent>
            <FieldLabel htmlFor="switch-invalid">{t("examples.more.m116")}</FieldLabel>
            <FieldDescription>
              {t("examples.phrase.p079")}
            </FieldDescription>
          </FieldContent>
          <Switch id="switch-invalid" aria-invalid />
        </Field>
        <Field data-disabled orientation="horizontal">
          <FieldContent>
            <FieldLabel htmlFor="switch-disabled-field">
              {t("examples.phrase.p080")}
            </FieldLabel>
            <FieldDescription>
              {t("examples.phrase.p081")}
            </FieldDescription>
          </FieldContent>
          <Switch id="switch-disabled-field" disabled />
        </Field>
      </FieldGroup>
    </Example>
  )
}

function SliderFields() {
  const { t } = useTranslations()
  const [volume, setVolume] = useState([50])
  const [brightness, setBrightness] = useState([75])
  const [temperature, setTemperature] = useState([0.3, 0.7])
  const [priceRange, setPriceRange] = useState([25, 75])
  const [colorBalance, setColorBalance] = useState([10, 20, 70])

  return (
    <Example title={t("examples.heading.h170")}>
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="slider-volume">{t("ui.kitchenIsland.volume")}</FieldLabel>
          <Slider
            id="slider-volume"
            value={volume}
            onValueChange={(value) => setVolume(value as number[])}
            max={100}
            step={1}
          />
        </Field>
        <Field>
          <FieldLabel htmlFor="slider-brightness">{t("examples.more.m117")}</FieldLabel>
          <Slider
            id="slider-brightness"
            value={brightness}
            onValueChange={(value) => setBrightness(value as number[])}
            max={100}
            step={5}
          />
          <FieldDescription>
            Current brightness: {brightness[0]}%
          </FieldDescription>
        </Field>
        <Field>
          <FieldLabel htmlFor="slider-quality">{t("examples.more.m118")}</FieldLabel>
          <FieldDescription>
            {t("examples.phrase.p082")}
          </FieldDescription>
          <Slider
            id="slider-quality"
            defaultValue={[720]}
            max={1080}
            min={360}
            step={360}
          />
        </Field>
        <Field>
          <FieldLabel htmlFor="slider-temperature">
            {t("examples.phrase.p083")}
          </FieldLabel>
          <Slider
            id="slider-temperature"
            value={temperature}
            onValueChange={(value) => setTemperature(value as number[])}
            min={0}
            max={1}
            step={0.1}
          />
          <FieldDescription>
            {fillMessage(t("examples.field.temperatureRange"), { min: temperature[0].toFixed(1), max: temperature[1].toFixed(1) })}
          </FieldDescription>
        </Field>
        <Field>
          <FieldLabel htmlFor="slider-price-range">{t("examples.field.priceRange")}</FieldLabel>
          <Slider
            id="slider-price-range"
            value={priceRange}
            onValueChange={(value) => setPriceRange(value as number[])}
            max={100}
            step={5}
          />
          <FieldDescription>
            ${priceRange[0]} - ${priceRange[1]}
          </FieldDescription>
        </Field>
        <Field>
          <FieldLabel htmlFor="slider-color-balance">{t("examples.more.m119")}</FieldLabel>
          <Slider
            id="slider-color-balance"
            value={colorBalance}
            onValueChange={(value) => setColorBalance(value as number[])}
            max={100}
            step={10}
          />
          <FieldDescription>
            {fillMessage(t("examples.field.colorBalance"), { red: colorBalance[0], green: colorBalance[1], blue: colorBalance[2] })}
          </FieldDescription>
        </Field>
        <Field data-invalid>
          <FieldLabel htmlFor="slider-invalid">{t("examples.more.m120")}</FieldLabel>
          <Slider
            id="slider-invalid"
            defaultValue={[30]}
            max={100}
            aria-invalid
          />
          <FieldDescription>
            {t("examples.phrase.p084")}
          </FieldDescription>
        </Field>
        <Field data-disabled>
          <FieldLabel htmlFor="slider-disabled-field">
            {t("examples.phrase.p085")}
          </FieldLabel>
          <Slider
            id="slider-disabled-field"
            defaultValue={[50]}
            max={100}
            disabled
          />
          <FieldDescription>
            {t("examples.phrase.p086")}
          </FieldDescription>
        </Field>
      </FieldGroup>
    </Example>
  )
}

function InputOTPFields() {
  const { t } = useTranslations()

  const [value, setValue] = useState("")
  const [pinValue, setPinValue] = useState("")

  return (
    <Example title={t("examples.heading.h171")}>
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="otp-basic">{t("examples.more.m121")}</FieldLabel>
          <InputOTP id="otp-basic" maxLength={6}>
            <InputOTPGroup>
              <InputOTPSlot index={0} />
              <InputOTPSlot index={1} />
              <InputOTPSlot index={2} />
              <InputOTPSlot index={3} />
              <InputOTPSlot index={4} />
              <InputOTPSlot index={5} />
            </InputOTPGroup>
          </InputOTP>
        </Field>
        <Field>
          <FieldLabel htmlFor="otp-with-desc">{t("examples.more.m122")}</FieldLabel>
          <InputOTP
            id="otp-with-desc"
            maxLength={6}
            value={value}
            onChange={setValue}
          >
            <InputOTPGroup>
              <InputOTPSlot index={0} />
              <InputOTPSlot index={1} />
              <InputOTPSlot index={2} />
              <InputOTPSlot index={3} />
              <InputOTPSlot index={4} />
              <InputOTPSlot index={5} />
            </InputOTPGroup>
          </InputOTP>
          <FieldDescription>
            {t("examples.phrase.p087")}
          </FieldDescription>
        </Field>
        <Field>
          <FieldLabel htmlFor="otp-separator">
            {t("examples.phrase.p088")}
          </FieldLabel>
          <InputOTP id="otp-separator" maxLength={6}>
            <InputOTPGroup>
              <InputOTPSlot index={0} />
              <InputOTPSlot index={1} />
              <InputOTPSlot index={2} />
            </InputOTPGroup>
            <InputOTPSeparator />
            <InputOTPGroup>
              <InputOTPSlot index={3} />
              <InputOTPSlot index={4} />
              <InputOTPSlot index={5} />
            </InputOTPGroup>
          </InputOTP>
          <FieldDescription>
            {t("examples.phrase.p089")}
          </FieldDescription>
        </Field>
        <Field>
          <FieldLabel htmlFor="otp-pin">{t("examples.more.m123")}</FieldLabel>
          <InputOTP
            id="otp-pin"
            maxLength={4}
            pattern={REGEXP_ONLY_DIGITS}
            value={pinValue}
            onChange={setPinValue}
          >
            <InputOTPGroup>
              <InputOTPSlot index={0} />
              <InputOTPSlot index={1} />
              <InputOTPSlot index={2} />
              <InputOTPSlot index={3} />
            </InputOTPGroup>
          </InputOTP>
          <FieldDescription>
            {t("examples.phrase.p090")}
          </FieldDescription>
        </Field>
        <Field data-invalid>
          <FieldLabel htmlFor="otp-invalid">{t("examples.more.m124")}</FieldLabel>
          <InputOTP id="otp-invalid" maxLength={6}>
            <InputOTPGroup>
              <InputOTPSlot index={0} aria-invalid />
              <InputOTPSlot index={1} aria-invalid />
              <InputOTPSlot index={2} aria-invalid />
              <InputOTPSlot index={3} aria-invalid />
              <InputOTPSlot index={4} aria-invalid />
              <InputOTPSlot index={5} aria-invalid />
            </InputOTPGroup>
          </InputOTP>
          <FieldDescription>
            {t("examples.phrase.p091")}
          </FieldDescription>
        </Field>
        <Field data-disabled>
          <FieldLabel htmlFor="otp-disabled-field">{t("examples.more.m125")}</FieldLabel>
          <InputOTP id="otp-disabled-field" maxLength={6} disabled>
            <InputOTPGroup>
              <InputOTPSlot index={0} />
              <InputOTPSlot index={1} />
              <InputOTPSlot index={2} />
              <InputOTPSlot index={3} />
              <InputOTPSlot index={4} />
              <InputOTPSlot index={5} />
            </InputOTPGroup>
          </InputOTP>
          <FieldDescription>
            {t("examples.phrase.p092")}
          </FieldDescription>
        </Field>
      </FieldGroup>
    </Example>
  )
}

function HorizontalFields() {
  const { t } = useTranslations()
  const basicItems = [
    { label: t("examples.select.aFruit"), value: null },
    { label: t("homeCards.apple"), value: "apple" },
    { label: t("homeCards.banana"), value: "banana" },
    { label: t("examples.option.orange"), value: "orange" },
  ]

  return (
    <Example title={t("examples.heading.h172")}>
      <FieldGroup className="**:data-[slot=field-content]:min-w-48">
        <Field orientation="horizontal">
          <FieldContent>
            <FieldLabel htmlFor="horizontal-input">{t("examples.username")}</FieldLabel>
            <FieldDescription>{t("examples.more.m126")}</FieldDescription>
          </FieldContent>
          <Input id="horizontal-input" placeholder="johndoe" />
        </Field>
        <Field orientation="horizontal">
          <FieldContent>
            <FieldLabel htmlFor="horizontal-textarea">{t("ui.githubProfile.bio")}</FieldLabel>
            <FieldDescription>
              {t("examples.phrase.p093")}
            </FieldDescription>
          </FieldContent>
          <Textarea
            id="horizontal-textarea"
            placeholder={t("examples.aria.a030")}
          />
        </Field>
        <Field orientation="horizontal">
          <FieldContent>
            <FieldLabel htmlFor="horizontal-switch">
              {t("ui.preferences.emailNotifications")}
            </FieldLabel>
            <FieldDescription>
              {t("examples.phrase.p094")}
            </FieldDescription>
          </FieldContent>
          <Switch id="horizontal-switch" />
        </Field>
        <Field orientation="horizontal">
          <FieldContent>
            <FieldLabel htmlFor="horizontal-select">{t("examples.item.favoriteFruit")}</FieldLabel>
            <FieldDescription>{t("examples.more.m127")}</FieldDescription>
          </FieldContent>
          <Select items={basicItems}>
            <SelectTrigger id="horizontal-select">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {basicItems.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </Field>
        <Field orientation="horizontal">
          <FieldContent>
            <FieldLabel htmlFor="horizontal-native-select">{t("examples.shared.country")}</FieldLabel>
            <FieldDescription>{t("examples.phrase.p065")}.</FieldDescription>
          </FieldContent>
          <NativeSelect id="horizontal-native-select">
            <NativeSelectOption value="">{t("examples.item.selectCountry")}</NativeSelectOption>
            <NativeSelectOption value="us">{t("examples.input.unitedStates")}</NativeSelectOption>
            <NativeSelectOption value="uk">{t("examples.input.unitedKingdom")}</NativeSelectOption>
            <NativeSelectOption value="ca">{t("examples.input.canada")}</NativeSelectOption>
          </NativeSelect>
        </Field>
        <Field orientation="horizontal">
          <FieldContent>
            <FieldLabel htmlFor="horizontal-slider">{t("ui.kitchenIsland.volume")}</FieldLabel>
            <FieldDescription>{t("examples.more.m128")}</FieldDescription>
          </FieldContent>
          <Slider id="horizontal-slider" defaultValue={[50]} max={100} />
        </Field>
      </FieldGroup>
    </Example>
  )
}
