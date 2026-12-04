"use client"

import * as React from "react"
import Form from "next/form"
import { toast } from "sonner"

import { fillMessage } from "@/lib/i18n/messages"
import { useCopy } from "@/lib/i18n/use-copy"
import { useTranslations } from "@/lib/i18n/use-translations"
import { Button } from "@/registry/new-york-v4/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/registry/new-york-v4/ui/card"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/registry/new-york-v4/ui/field"
import { Input } from "@/registry/new-york-v4/ui/input"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupText,
  InputGroupTextarea,
} from "@/registry/new-york-v4/ui/input-group"
import { Spinner } from "@/registry/new-york-v4/ui/spinner"

import { demoFormAction } from "./form-next-demo-action"
import { type FormState } from "./form-next-demo-schema"

export default function FormNextDemo() {
  const { t } = useTranslations()
  const copyText = useCopy()

  const [formState, formAction, pending] = React.useActionState<
    FormState,
    FormData
  >(demoFormAction, {
    values: {
      title: "",
      description: "",
    },
    errors: null,
    success: false,
  })
  const [descriptionLength, setDescriptionLength] = React.useState(0)

  React.useEffect(() => {
    if (formState.success) {
      toast(t("examples.form.feedbackThanks"), {
        description: t("examples.form.feedbackThanksDescription"),
      })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [formState.success])

  React.useEffect(() => {
    setDescriptionLength(formState.values.description.length)
  }, [formState.values.description])

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>{t("ui.typographySpecimen.bugReport")}</CardTitle>
        <CardDescription>
          {t("visitor.helpUsImproveByReportingBugs")}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form action={formAction} id="bug-report-form">
          <FieldGroup>
            <Field data-invalid={!!formState.errors?.title?.length}>
              <FieldLabel htmlFor="title">
                {t("examples.form.bugTitle")}
              </FieldLabel>
              <Input
                id="title"
                name="title"
                defaultValue={formState.values.title}
                disabled={pending}
                aria-invalid={!!formState.errors?.title?.length}
                placeholder={t("examples.form.bugTitlePlaceholder")}
                autoComplete="off"
              />
              {formState.errors?.title && (
                <FieldError>
                  {copyText(formState.errors.title[0] ?? "")}
                </FieldError>
              )}
            </Field>
            <Field data-invalid={!!formState.errors?.description?.length}>
              <FieldLabel htmlFor="description">
                {t("examples.description")}
              </FieldLabel>
              <InputGroup>
                <InputGroupTextarea
                  id="description"
                  name="description"
                  defaultValue={formState.values.description}
                  placeholder={t("examples.form.bugDescriptionPlaceholder")}
                  rows={6}
                  className="min-h-24 resize-none"
                  disabled={pending}
                  aria-invalid={!!formState.errors?.description?.length}
                  onChange={(e) => setDescriptionLength(e.target.value.length)}
                />
                <InputGroupAddon align="block-end">
                  <InputGroupText className="tabular-nums">
                    {fillMessage(t("examples.form.charactersCount"), {
                      count: descriptionLength,
                    })}
                  </InputGroupText>
                </InputGroupAddon>
              </InputGroup>
              <FieldDescription>
                {t("visitor.includeStepsToReproduceExpectedBehavior")}
              </FieldDescription>
              {formState.errors?.description && (
                <FieldError>
                  {copyText(formState.errors.description[0] ?? "")}
                </FieldError>
              )}
            </Field>
          </FieldGroup>
        </Form>
      </CardContent>
      <CardFooter>
        <Field orientation="horizontal">
          <Button type="submit" disabled={pending} form="bug-report-form">
            {pending && <Spinner />}
            {t("examples.submit")}
          </Button>
        </Field>
      </CardFooter>
    </Card>
  )
}
