"use client"

import { useTranslations } from "@/lib/i18n/use-translations"

import {
  Example,
  ExampleWrapper,
} from "@/registry/bases/radix/components/example"
import {
  Field,
  FieldDescription,
  FieldLabel,
} from "@/registry/bases/radix/ui/field"
import {
  NativeSelect,
  NativeSelectOptGroup,
  NativeSelectOption,
} from "@/registry/bases/radix/ui/native-select"

export default function NativeSelectExample() {
  return (
    <ExampleWrapper>
      <NativeSelectBasic />
      <NativeSelectWithGroups />
      <NativeSelectSizes />
      <NativeSelectWithField />
      <NativeSelectDisabled />
      <NativeSelectInvalid />
    </ExampleWrapper>
  )
}

function NativeSelectBasic() {
  const { t } = useTranslations()
  return (
    <Example title={t("visitor.basic")}>
      <NativeSelect>
        <NativeSelectOption value="">{t("examples.select.aFruit")}</NativeSelectOption>
        <NativeSelectOption value="apple">{t("homeCards.apple")}</NativeSelectOption>
        <NativeSelectOption value="banana">{t("homeCards.banana")}</NativeSelectOption>
        <NativeSelectOption value="blueberry">{t("examples.shared.blueberry")}</NativeSelectOption>
        <NativeSelectOption value="grapes" disabled>
          {t("examples.select.grapes")}
        </NativeSelectOption>
        <NativeSelectOption value="pineapple">{t("examples.select.pineapple")}</NativeSelectOption>
      </NativeSelect>
    </Example>
  )
}

function NativeSelectWithGroups() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.section.s020")}>
      <NativeSelect>
        <NativeSelectOption value="">{t("examples.more.m022")}</NativeSelectOption>
        <NativeSelectOptGroup label={t("examples.select.fruits")}>
          <NativeSelectOption value="apple">{t("homeCards.apple")}</NativeSelectOption>
          <NativeSelectOption value="banana">{t("homeCards.banana")}</NativeSelectOption>
          <NativeSelectOption value="blueberry">{t("examples.shared.blueberry")}</NativeSelectOption>
        </NativeSelectOptGroup>
        <NativeSelectOptGroup label={t("examples.select.vegetables")}>
          <NativeSelectOption value="carrot">{t("examples.select.carrot")}</NativeSelectOption>
          <NativeSelectOption value="broccoli">{t("examples.select.broccoli")}</NativeSelectOption>
          <NativeSelectOption value="spinach">{t("examples.select.spinach")}</NativeSelectOption>
        </NativeSelectOptGroup>
      </NativeSelect>
    </Example>
  )
}

function NativeSelectSizes() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.section.s002")}>
      <div className="flex flex-col gap-4">
        <NativeSelect size="sm">
          <NativeSelectOption value="">{t("examples.select.aFruit")}</NativeSelectOption>
          <NativeSelectOption value="apple">{t("homeCards.apple")}</NativeSelectOption>
          <NativeSelectOption value="banana">{t("homeCards.banana")}</NativeSelectOption>
          <NativeSelectOption value="blueberry">{t("examples.shared.blueberry")}</NativeSelectOption>
        </NativeSelect>
        <NativeSelect size="default">
          <NativeSelectOption value="">{t("examples.select.aFruit")}</NativeSelectOption>
          <NativeSelectOption value="apple">{t("homeCards.apple")}</NativeSelectOption>
          <NativeSelectOption value="banana">{t("homeCards.banana")}</NativeSelectOption>
          <NativeSelectOption value="blueberry">{t("examples.shared.blueberry")}</NativeSelectOption>
        </NativeSelect>
      </div>
    </Example>
  )
}

function NativeSelectWithField() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.section.s031")}>
      <Field>
        <FieldLabel htmlFor="native-select-country">{t("examples.shared.country")}</FieldLabel>
        <NativeSelect id="native-select-country">
          <NativeSelectOption value="">{t("examples.item.selectCountry")}</NativeSelectOption>
          <NativeSelectOption value="us">{t("examples.input.unitedStates")}</NativeSelectOption>
          <NativeSelectOption value="uk">{t("examples.input.unitedKingdom")}</NativeSelectOption>
          <NativeSelectOption value="ca">{t("examples.input.canada")}</NativeSelectOption>
          <NativeSelectOption value="au">{t("examples.word.w3")}</NativeSelectOption>
        </NativeSelect>
        <FieldDescription>{t("examples.phrase.p065")} of residence.</FieldDescription>
      </Field>
    </Example>
  )
}

function NativeSelectDisabled() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.disabled")}>
      <NativeSelect disabled>
        <NativeSelectOption value="">{t("examples.disabled")}</NativeSelectOption>
        <NativeSelectOption value="apple">{t("homeCards.apple")}</NativeSelectOption>
        <NativeSelectOption value="banana">{t("homeCards.banana")}</NativeSelectOption>
        <NativeSelectOption value="blueberry">{t("examples.shared.blueberry")}</NativeSelectOption>
      </NativeSelect>
    </Example>
  )
}

function NativeSelectInvalid() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.inputGroup.invalid")}>
      <NativeSelect aria-invalid="true">
        <NativeSelectOption value="">{t("examples.nativeSelect.errorState")}</NativeSelectOption>
        <NativeSelectOption value="apple">{t("homeCards.apple")}</NativeSelectOption>
        <NativeSelectOption value="banana">{t("homeCards.banana")}</NativeSelectOption>
        <NativeSelectOption value="blueberry">{t("examples.shared.blueberry")}</NativeSelectOption>
      </NativeSelect>
    </Example>
  )
}
