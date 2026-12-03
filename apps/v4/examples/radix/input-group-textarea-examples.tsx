"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import {
  ArrowUpIcon,
  CodeIcon,
  CopyIcon,
  InfoIcon,
  RefreshCwIcon,
} from "lucide-react"

import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/styles/radix-nova/ui/field"
import { Input } from "@/styles/radix-nova/ui/input"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupText,
  InputGroupTextarea,
} from "@/styles/radix-nova/ui/input-group"
import { Textarea } from "@/styles/radix-nova/ui/textarea"

export function InputGroupTextareaExamples() {
  const { t } = useTranslations()

  return (
    <FieldGroup>
      <Field>
        <FieldLabel htmlFor="textarea-header-footer-12">
          {t("visitor.defaultTextareaNoInputGroup")}
        </FieldLabel>
        <Textarea
          id="textarea-header-footer-12"
          placeholder={t("examples.inputGroup.enterYourTextHere")}
        />
      </Field>
      <Field>
        <FieldLabel htmlFor="textarea-header-footer-13">{t("examples.inputGroup.inputGroup")}</FieldLabel>
        <InputGroup>
          <InputGroupTextarea
            id="textarea-header-footer-13"
            placeholder={t("examples.inputGroup.enterYourTextHere")}
          />
        </InputGroup>
        <FieldDescription>
          {t("visitor.thisIsADescriptionOfThe")}
        </FieldDescription>
      </Field>
      <Field data-invalid="true">
        <FieldLabel htmlFor="textarea-header-footer-14">{t("examples.inputGroup.invalid")}</FieldLabel>
        <InputGroup>
          <InputGroupTextarea
            id="textarea-header-footer-14"
            placeholder={t("examples.inputGroup.enterYourTextHere")}
            aria-invalid="true"
          />
        </InputGroup>
        <FieldDescription>
          {t("visitor.thisIsADescriptionOfThe")}
        </FieldDescription>
      </Field>
      <Field data-disabled="true">
        <FieldLabel htmlFor="textarea-header-footer-15">{t("examples.disabled")}</FieldLabel>
        <InputGroup>
          <InputGroupTextarea
            id="textarea-header-footer-15"
            placeholder={t("examples.inputGroup.enterYourTextHere")}
            disabled
          />
        </InputGroup>
        <FieldDescription>
          {t("visitor.thisIsADescriptionOfThe")}
        </FieldDescription>
      </Field>
      <Field>
        <FieldLabel htmlFor="prompt-31">{t("examples.inputGroup.addonBlockStart")}</FieldLabel>
        <InputGroup>
          <InputGroupTextarea id="prompt-31" />
          <InputGroupAddon align="block-start">
            <InputGroupText>{t("examples.inputGroup.askSearchOrChat")}</InputGroupText>
            <InfoIcon className="ml-auto text-muted-foreground" />
          </InputGroupAddon>
        </InputGroup>
        <FieldDescription>
          {t("visitor.thisIsADescriptionOfThe")}
        </FieldDescription>
      </Field>
      <Field>
        <FieldLabel htmlFor="textarea-header-footer-30">
          {t("examples.inputGroup.addonBlockEnd")}
        </FieldLabel>
        <InputGroup>
          <InputGroupTextarea
            id="textarea-header-footer-30"
            placeholder={t("examples.inputGroup.enterYourTextHere")}
          />
          <InputGroupAddon align="block-end">
            <InputGroupText>{t("visitor.label0280Characters")}</InputGroupText>
            <InputGroupButton
              variant="default"
              size="icon-xs"
              className="ml-auto rounded-full"
            >
              <ArrowUpIcon />
              <span className="sr-only">{t("examples.send")}</span>
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
      </Field>
      <Field>
        <FieldLabel htmlFor="textarea-comment-31">{t("examples.inputGroup.addonButtons")}</FieldLabel>
        <InputGroup>
          <InputGroupTextarea
            id="textarea-comment-31"
            placeholder={t("examples.inputGroup.shareYourThoughts")}
            className="min-h-[120px]"
          />
          <InputGroupAddon align="block-end">
            <InputGroupButton variant="ghost" className="ml-auto" size="sm">
              {t("common.cancel")}</InputGroupButton>
            <InputGroupButton variant="default" size="sm">
              {t("visitor.postComment")}
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
      </Field>
      <Field>
        <FieldLabel htmlFor="textarea-code-32">{t("examples.shared.codeEditor")}</FieldLabel>
        <InputGroup>
          <InputGroupTextarea
            id="textarea-code-32"
            placeholder="console.log('Hello, world!');"
            className="min-h-[300px] py-3"
          />
          <InputGroupAddon align="block-start" className="border-b">
            <InputGroupText className="font-mono font-medium">
              <CodeIcon />
              script.js
            </InputGroupText>
            <InputGroupButton size="icon-xs" className="ml-auto">
              <RefreshCwIcon />
            </InputGroupButton>
            <InputGroupButton size="icon-xs" variant="ghost">
              <CopyIcon />
            </InputGroupButton>
          </InputGroupAddon>
          <InputGroupAddon align="block-end" className="border-t">
            <InputGroupText>{t("examples.inputGroup.line1Column1")}</InputGroupText>
            <InputGroupText className="ml-auto">{t("examples.inputGroup.javaScript")}</InputGroupText>
          </InputGroupAddon>
        </InputGroup>
      </Field>
    </FieldGroup>
  )
}
