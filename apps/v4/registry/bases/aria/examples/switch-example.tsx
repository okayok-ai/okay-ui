"use client"

import { useTranslations } from "@/lib/i18n/use-translations"

import {
  Example,
  ExampleWrapper,
} from "@/registry/bases/aria/components/example"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
  FieldTitle,
} from "@/registry/bases/aria/ui/field"
import { Label } from "@/registry/bases/aria/ui/label"
import { Switch } from "@/registry/bases/aria/ui/switch"

export default function SwitchExample() {
  return (
    <ExampleWrapper>
      <SwitchBasic />
      <SwitchWithDescription />
      <SwitchWithLabel />
      <SwitchDisabled />
      <SwitchSizes />
    </ExampleWrapper>
  )
}

function SwitchBasic() {
  const { t } = useTranslations()
  return (
    <Example title={t("visitor.basic")}>
      <Field orientation="horizontal">
        <Switch id="switch-basic" />
        <FieldLabel htmlFor="switch-basic">{t("examples.switch.airplaneMode")}</FieldLabel>
      </Field>
    </Example>
  )
}

function SwitchWithLabel() {
  const { t } = useTranslations()

  return (
    <Example title={t("examples.section.s009")}>
      <div className="flex items-center gap-2">
        <Switch id="switch-bluetooth" defaultSelected />
        <Label htmlFor="switch-bluetooth">Bluetooth</Label>
      </div>
    </Example>
  )
}

function SwitchWithDescription() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.section.s006")}>
      <FieldLabel htmlFor="switch-focus-mode">
        <Field orientation="horizontal">
          <FieldContent>
            <FieldTitle>{t("examples.switch.shareAcrossDevices")}</FieldTitle>
            <FieldDescription>
              Focus is shared across devices, and turns off when you leave the
              app.
            </FieldDescription>
          </FieldContent>
          <Switch id="switch-focus-mode" />
        </Field>
      </FieldLabel>
    </Example>
  )
}

function SwitchDisabled() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.disabled")}>
      <div className="flex flex-col gap-12">
        <div className="flex items-center gap-2">
          <Switch id="switch-disabled-unchecked" isDisabled />
          <Label htmlFor="switch-disabled-unchecked">
            {t("examples.phrase.p104")}
          </Label>
        </div>
        <div className="flex items-center gap-2">
          <Switch id="switch-disabled-checked" defaultSelected isDisabled />
          <Label htmlFor="switch-disabled-checked">{t("examples.more.m142")}</Label>
        </div>
      </div>
    </Example>
  )
}

function SwitchSizes() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.section.s002")}>
      <div className="flex flex-col gap-12">
        <div className="flex items-center gap-2">
          <Switch id="switch-size-sm" size="sm" />
          <Label htmlFor="switch-size-sm">{t("examples.small")}</Label>
        </div>
        <div className="flex items-center gap-2">
          <Switch id="switch-size-default" size="default" />
          <Label htmlFor="switch-size-default">{t("create.default")}</Label>
        </div>
      </div>
    </Example>
  )
}
