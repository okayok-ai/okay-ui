"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { CopyIcon, FileCodeIcon } from "lucide-react"

import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/styles/radix-nova/ui/field"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
} from "@/styles/radix-nova/ui/input-group"

export function InputGroupBlockStart() {
  const { t } = useTranslations()

  return (
    <FieldGroup className="max-w-sm">
      <Field>
        <FieldLabel htmlFor="block-start-input">{t("examples.input")}</FieldLabel>
        <InputGroup className="h-auto">
          <InputGroupInput
            id="block-start-input"
            placeholder={t("examples.inputGroup.enterYourName")}
          />
          <InputGroupAddon align="block-start">
            <InputGroupText>{t("examples.inputGroup.fullName")}</InputGroupText>
          </InputGroupAddon>
        </InputGroup>
        <FieldDescription>{t("examples.inputGroup.headerPositionedAboveInput")}</FieldDescription>
      </Field>
      <Field>
        <FieldLabel htmlFor="block-start-textarea">{t("examples.inputGroup.textarea")}</FieldLabel>
        <InputGroup>
          <InputGroupTextarea
            id="block-start-textarea"
            placeholder="console.log('Hello, world!');"
            className="font-mono text-sm"
          />
          <InputGroupAddon align="block-start">
            <FileCodeIcon className="text-muted-foreground" />
            <InputGroupText className="font-mono">script.js</InputGroupText>
            <InputGroupButton size="icon-xs" className="ml-auto">
              <CopyIcon />
              <span className="sr-only">{t("common.copy")}</span>
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
        <FieldDescription>
          {t("visitor.headerPositionedAboveTheTextarea")}
        </FieldDescription>
      </Field>
    </FieldGroup>
  )
}
