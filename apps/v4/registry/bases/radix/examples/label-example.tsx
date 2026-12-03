"use client"

import { useTranslations } from "@/lib/i18n/use-translations"

import {
  Example,
  ExampleWrapper,
} from "@/registry/bases/radix/components/example"
import { Checkbox } from "@/registry/bases/radix/ui/checkbox"
import { Field } from "@/registry/bases/radix/ui/field"
import { Input } from "@/registry/bases/radix/ui/input"
import { Label } from "@/registry/bases/radix/ui/label"
import { Textarea } from "@/registry/bases/radix/ui/textarea"

export default function LabelExample() {
  return (
    <ExampleWrapper>
      <LabelWithCheckbox />
      <LabelWithInput />
      <LabelDisabled />
      <LabelWithTextarea />
    </ExampleWrapper>
  )
}

function LabelWithCheckbox() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.heading.h004")}>
      <Field orientation="horizontal">
        <Checkbox id="label-demo-terms" />
        <Label htmlFor="label-demo-terms">{t("examples.shared.acceptTermsAndConditions")}</Label>
      </Field>
    </Example>
  )
}

function LabelWithInput() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.section.s015")}>
      <Field>
        <Label htmlFor="label-demo-username">{t("examples.username")}</Label>
        <Input id="label-demo-username" placeholder={t("examples.username")} />
      </Field>
    </Example>
  )
}

function LabelDisabled() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.disabled")}>
      <Field data-disabled={true}>
        <Label htmlFor="label-demo-disabled">{t("examples.disabled")}</Label>
        <Input id="label-demo-disabled" placeholder={t("examples.disabled")} disabled />
      </Field>
    </Example>
  )
}

function LabelWithTextarea() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.heading.h005")}>
      <Field>
        <Label htmlFor="label-demo-message">{t("examples.message")}</Label>
        <Textarea id="label-demo-message" placeholder={t("examples.message")} />
      </Field>
    </Example>
  )
}
