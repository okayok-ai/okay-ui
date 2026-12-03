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
            placeholder={t("examples.p54f2dd99")}
          />
          <InputGroupAddon align="block-start">
            <InputGroupText>{t("examples.p64346b48")}</InputGroupText>
          </InputGroupAddon>
        </InputGroup>
        <FieldDescription>{t("examples.p6b14da25")}</FieldDescription>
      </Field>
      <Field>
        <FieldLabel htmlFor="block-start-textarea">{t("examples.p181339fc")}</FieldLabel>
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
              <span className="sr-only">{t("examples.copy")}</span>
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
        <FieldDescription>
          Header positioned above the textarea.
        </FieldDescription>
      </Field>
    </FieldGroup>
  )
}
