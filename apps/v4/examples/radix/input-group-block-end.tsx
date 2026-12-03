"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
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

export function InputGroupBlockEnd() {
  const { t } = useTranslations()

  return (
    <FieldGroup className="max-w-sm">
      <Field>
        <FieldLabel htmlFor="block-end-input">{t("examples.input")}</FieldLabel>
        <InputGroup className="h-auto">
          <InputGroupInput id="block-end-input" placeholder={t("examples.inputGroup.enterAmount")} />
          <InputGroupAddon align="block-end">
            <InputGroupText>USD</InputGroupText>
          </InputGroupAddon>
        </InputGroup>
        <FieldDescription>{t("examples.inputGroup.footerPositionedBelowInput")}</FieldDescription>
      </Field>
      <Field>
        <FieldLabel htmlFor="block-end-textarea">{t("examples.inputGroup.textarea")}</FieldLabel>
        <InputGroup>
          <InputGroupTextarea
            id="block-end-textarea"
            placeholder={t("examples.inputGroup.writeAComment")}
          />
          <InputGroupAddon align="block-end">
            <InputGroupText>0/280</InputGroupText>
            <InputGroupButton variant="default" size="sm" className="ml-auto">
              {t("visitor.post")}
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
        <FieldDescription>
          {t("visitor.footerPositionedBelowTheTextarea")}
        </FieldDescription>
      </Field>
    </FieldGroup>
  )
}
