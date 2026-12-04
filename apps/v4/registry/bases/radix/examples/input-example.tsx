"use client"

import { useTranslations } from "@/lib/i18n/use-translations"

import {
  Example,
  ExampleWrapper,
} from "@/registry/bases/radix/components/example"
import { Button } from "@/registry/bases/radix/ui/button"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/registry/bases/radix/ui/field"
import { Input } from "@/registry/bases/radix/ui/input"
import {
  NativeSelect,
  NativeSelectOption,
} from "@/registry/bases/radix/ui/native-select"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/registry/bases/radix/ui/select"

export default function InputExample() {
  return (
    <ExampleWrapper>
      <InputBasic />
      <InputInvalid />
      <InputWithLabel />
      <InputWithDescription />
      <InputDisabled />
      <InputTypes />
      <InputWithSelect />
      <InputWithButton />
      <InputWithNativeSelect />
      <InputForm />
    </ExampleWrapper>
  )
}

function InputBasic() {
  const { t } = useTranslations()
  return (
    <Example title={t("visitor.basic")}>
      <Input type="email" placeholder={t("examples.email")} />
    </Example>
  )
}

function InputInvalid() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.inputGroup.invalid")}>
      <Input type="text" placeholder={t("examples.shared.error")} aria-invalid="true" />
    </Example>
  )
}

function InputWithLabel() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.section.s009")}>
      <Field>
        <FieldLabel htmlFor="input-demo-email">{t("examples.email")}</FieldLabel>
        <Input
          id="input-demo-email"
          type="email"
          placeholder="name@example.com"
        />
      </Field>
    </Example>
  )
}

function InputWithDescription() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.section.s006")}>
      <Field>
        <FieldLabel htmlFor="input-demo-username">{t("examples.username")}</FieldLabel>
        <Input
          id="input-demo-username"
          type="text"
          placeholder={t("examples.input.enterYourUsername")}
        />
        <FieldDescription>
          {t("visitor.chooseAUniqueUsernameForYour")}
        </FieldDescription>
      </Field>
    </Example>
  )
}

function InputDisabled() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.disabled")}>
      <Field>
        <FieldLabel htmlFor="input-demo-disabled">{t("examples.email")}</FieldLabel>
        <Input
          id="input-demo-disabled"
          type="email"
          placeholder={t("examples.email")}
          disabled
        />
      </Field>
    </Example>
  )
}

function InputTypes() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.heading.h138")}>
      <div className="flex w-full flex-col gap-6">
        <Field>
          <FieldLabel htmlFor="input-demo-password">{t("examples.password")}</FieldLabel>
          <Input
            id="input-demo-password"
            type="password"
            placeholder={t("examples.password")}
          />
        </Field>
        <Field>
          <FieldLabel htmlFor="input-demo-tel">{t("examples.input.phone")}</FieldLabel>
          <Input
            id="input-demo-tel"
            type="tel"
            placeholder="+1 (555) 123-4567"
          />
        </Field>
        <Field>
          <FieldLabel htmlFor="input-demo-url">{t("examples.input.url")}</FieldLabel>
          <Input
            id="input-demo-url"
            type="url"
            placeholder="https://example.com"
          />
        </Field>
        <Field>
          <FieldLabel htmlFor="input-demo-search">{t("create.search")}</FieldLabel>
          <Input id="input-demo-search" type="search" placeholder={t("create.search")} />
        </Field>
        <Field>
          <FieldLabel htmlFor="input-demo-number">{t("examples.input.number")}</FieldLabel>
          <Input id="input-demo-number" type="number" placeholder="123" />
        </Field>
        <Field>
          <FieldLabel htmlFor="input-demo-date">{t("examples.shared.date")}</FieldLabel>
          <Input id="input-demo-date" type="date" />
        </Field>
        <Field>
          <FieldLabel htmlFor="input-demo-time">{t("examples.datePicker.time")}</FieldLabel>
          <Input id="input-demo-time" type="time" />
        </Field>
        <Field>
          <FieldLabel htmlFor="input-demo-file">{t("examples.file")}</FieldLabel>
          <Input id="input-demo-file" type="file" />
        </Field>
      </div>
    </Example>
  )
}

function InputWithSelect() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.section.s012")}>
      <div className="flex w-full gap-2">
        <Input type="text" placeholder={t("examples.inputGroup.enterAmount")} className="flex-1" />
        <Select defaultValue="usd">
          <SelectTrigger className="w-32">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectItem value="usd">USD</SelectItem>
              <SelectItem value="eur">EUR</SelectItem>
              <SelectItem value="gbp">GBP</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>
    </Example>
  )
}

function InputWithButton() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.section.s028")}>
      <div className="flex w-full gap-2">
        <Input type="search" placeholder={t("command.search")} className="flex-1" />
        <Button>{t("create.search")}</Button>
      </div>
    </Example>
  )
}

function InputWithNativeSelect() {
  const { t } = useTranslations()

  return (
    <Example title={t("examples.heading.h139")}>
      <div className="flex w-full gap-2">
        <Input type="tel" placeholder="(555) 123-4567" className="flex-1" />
        <NativeSelect defaultValue="+1">
          <NativeSelectOption value="+1">+1</NativeSelectOption>
          <NativeSelectOption value="+44">+44</NativeSelectOption>
          <NativeSelectOption value="+46">+46</NativeSelectOption>
        </NativeSelect>
      </div>
    </Example>
  )
}

function InputForm() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.section.s008")}>
      <form className="w-full">
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="form-name">{t("examples.name")}</FieldLabel>
            <Input id="form-name" type="text" placeholder="John Doe" />
          </Field>
          <Field>
            <FieldLabel htmlFor="form-email">{t("examples.email")}</FieldLabel>
            <Input
              id="form-email"
              type="email"
              placeholder="john@example.com"
            />
            <FieldDescription>
              {t("examples.item.neverShareEmail")}
            </FieldDescription>
          </Field>
          <div className="grid grid-cols-2 gap-4">
            <Field>
              <FieldLabel htmlFor="form-phone">{t("examples.input.phone")}</FieldLabel>
              <Input
                id="form-phone"
                type="tel"
                placeholder="+1 (555) 123-4567"
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="form-country">{t("examples.shared.country")}</FieldLabel>
              <Select defaultValue="us">
                <SelectTrigger id="form-country">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectItem value="us">{t("examples.input.unitedStates")}</SelectItem>
                    <SelectItem value="uk">{t("examples.input.unitedKingdom")}</SelectItem>
                    <SelectItem value="ca">{t("examples.input.canada")}</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            </Field>
          </div>
          <Field>
            <FieldLabel htmlFor="form-address">{t("examples.input.address")}</FieldLabel>
            <Input id="form-address" type="text" placeholder="123 Main St" />
          </Field>
          <Field orientation="horizontal">
            <Button type="button" variant="outline">
              {t("common.cancel")}
            </Button>
            <Button type="submit">{t("examples.submit")}</Button>
          </Field>
        </FieldGroup>
      </form>
    </Example>
  )
}
