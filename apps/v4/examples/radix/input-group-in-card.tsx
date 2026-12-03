"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { ExternalLinkIcon, MailIcon } from "lucide-react"

import { Button } from "@/styles/radix-nova/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/styles/radix-nova/ui/card"
import { Field, FieldGroup, FieldLabel } from "@/styles/radix-nova/ui/field"
import { Input } from "@/styles/radix-nova/ui/input"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
} from "@/styles/radix-nova/ui/input-group"

export function InputGroupInCard() {
  const { t } = useTranslations()

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>{t("examples.inputGroup.cardWithInputGroup")}</CardTitle>
        <CardDescription>{t("examples.inputGroup.cardInputGroup")}</CardDescription>
      </CardHeader>
      <CardContent>
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="email-input">{t("homeCards.emailAddress")}</FieldLabel>
            <InputGroup>
              <InputGroupInput
                id="email-input"
                type="email"
                placeholder="you@example.com"
              />
              <InputGroupAddon align="inline-end">
                <MailIcon />
              </InputGroupAddon>
            </InputGroup>
          </Field>
          <Field>
            <FieldLabel htmlFor="website-input">{t("examples.input.websiteUrl")}</FieldLabel>
            <InputGroup>
              <InputGroupAddon>
                <InputGroupText>https://</InputGroupText>
              </InputGroupAddon>
              <InputGroupInput id="website-input" placeholder="example.com" />
              <InputGroupAddon align="inline-end">
                <ExternalLinkIcon />
              </InputGroupAddon>
            </InputGroup>
          </Field>
          <Field>
            <FieldLabel htmlFor="feedback-textarea">
              {t("visitor.feedbackComments")}
            </FieldLabel>
            <InputGroup>
              <InputGroupTextarea
                id="feedback-textarea"
                placeholder={t("examples.inputGroup.shareYourThoughts")}
                className="min-h-[100px]"
              />
              <InputGroupAddon align="block-end">
                <InputGroupText>{t("visitor.label0500Characters")}</InputGroupText>
              </InputGroupAddon>
            </InputGroup>
          </Field>
        </FieldGroup>
      </CardContent>
      <CardFooter className="justify-end gap-2">
        <Button variant="outline">{t("common.cancel")}</Button>
        <Button>{t("examples.submit")}</Button>
      </CardFooter>
    </Card>
  )
}
