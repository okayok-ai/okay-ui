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
import { Textarea } from "@/registry/bases/radix/ui/textarea"

export default function TextareaExample() {
  return (
    <ExampleWrapper>
      <TextareaBasic />
      <TextareaInvalid />
      <TextareaWithLabel />
      <TextareaWithDescription />
      <TextareaDisabled />
    </ExampleWrapper>
  )
}

function TextareaBasic() {
  const { t } = useTranslations()
  return (
    <Example title={t("visitor.basic")}>
      <Textarea placeholder={t("examples.textarea.typeYourMessageHere")} />
    </Example>
  )
}

function TextareaInvalid() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.inputGroup.invalid")}>
      <Textarea placeholder={t("examples.textarea.typeYourMessageHere")} aria-invalid="true" />
    </Example>
  )
}

function TextareaWithLabel() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.section.s009")}>
      <Field>
        <FieldLabel htmlFor="textarea-demo-message">{t("examples.message")}</FieldLabel>
        <Textarea
          id="textarea-demo-message"
          placeholder={t("examples.textarea.typeYourMessageHere")}
          rows={6}
        />
      </Field>
    </Example>
  )
}

function TextareaWithDescription() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.section.s006")}>
      <Field>
        <FieldLabel htmlFor="textarea-demo-message-2">{t("examples.message")}</FieldLabel>
        <Textarea
          id="textarea-demo-message-2"
          placeholder={t("examples.textarea.typeYourMessageHere")}
          rows={6}
        />
        <FieldDescription>
          {t("examples.phrase.p058")}
        </FieldDescription>
      </Field>
    </Example>
  )
}

function TextareaDisabled() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.disabled")}>
      <Field>
        <FieldLabel htmlFor="textarea-demo-disabled">{t("examples.message")}</FieldLabel>
        <Textarea
          id="textarea-demo-disabled"
          placeholder={t("examples.textarea.typeYourMessageHere")}
          disabled
        />
      </Field>
    </Example>
  )
}
