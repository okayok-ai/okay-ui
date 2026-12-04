"use client"

import * as React from "react"
import Form from "next/form"
import { toast } from "sonner"

import { useCopy } from "@/lib/i18n/use-copy"
import { useTranslations } from "@/lib/i18n/use-translations"
import { Button } from "@/registry/new-york-v4/ui/button"
import { Card, CardContent, CardFooter } from "@/registry/new-york-v4/ui/card"
import { Checkbox } from "@/registry/new-york-v4/ui/checkbox"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  FieldTitle,
} from "@/registry/new-york-v4/ui/field"
import {
  RadioGroup,
  RadioGroupItem,
} from "@/registry/new-york-v4/ui/radio-group"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/registry/new-york-v4/ui/select"
import { Spinner } from "@/registry/new-york-v4/ui/spinner"
import { Switch } from "@/registry/new-york-v4/ui/switch"

import { complexFormAction } from "./form-next-complex-action"
import { addons, type FormState } from "./form-next-complex-schema"

const addonCopy = {
  analytics: {
    titleKey: "examples.analytics",
    descriptionKey: "examples.form.addonAnalyticsDescription",
  },
  backup: {
    titleKey: "examples.form.addonBackupTitle",
    descriptionKey: "examples.form.addonBackupDescription",
  },
  support: {
    titleKey: "ui.invoice.prioritySupport",
    descriptionKey: "examples.form.addonSupportDescription",
  },
} as const

export default function FormNextComplex() {
  const { t } = useTranslations()
  const copyText = useCopy()

  const [formState, formAction, pending] = React.useActionState<
    FormState,
    FormData
  >(complexFormAction, {
    values: {
      plan: "basic",
      billingPeriod: "monthly",
      addons: [],
      emailNotifications: false,
    },
    errors: null,
    success: false,
  })

  React.useEffect(() => {
    if (formState.success) {
      toast.success(t("examples.form.preferencesSaved"), {
        description: t("examples.form.subscriptionUpdated"),
      })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [formState.success])

  return (
    <Card className="w-full max-w-sm">
      <CardContent>
        <Form action={formAction} id="subscription-form">
          <FieldGroup>
            <FieldSet data-invalid={!!formState.errors?.plan?.length}>
              <FieldLegend>{t("examples.subscriptionPlan")}</FieldLegend>
              <FieldDescription>
                {t("visitor.chooseYourSubscriptionPlan")}
              </FieldDescription>
              <RadioGroup
                name="plan"
                defaultValue={formState.values.plan}
                disabled={pending}
                aria-invalid={!!formState.errors?.plan?.length}
              >
                <FieldLabel htmlFor="basic">
                  <Field orientation="horizontal">
                    <FieldContent>
                      <FieldTitle>{t("visitor.basic")}</FieldTitle>
                      <FieldDescription>
                        {t("examples.questionnaire.individualsSmallTeams")}
                      </FieldDescription>
                    </FieldContent>
                    <RadioGroupItem value="basic" id="basic" />
                  </Field>
                </FieldLabel>
                <FieldLabel htmlFor="pro">
                  <Field orientation="horizontal">
                    <FieldContent>
                      <FieldTitle>{t("examples.radioGroup.pro")}</FieldTitle>
                      <FieldDescription>
                        {t("visitor.forBusinessesWithHigherDemands")}
                      </FieldDescription>
                    </FieldContent>
                    <RadioGroupItem value="pro" id="pro" />
                  </Field>
                </FieldLabel>
              </RadioGroup>
              {formState.errors?.plan && (
                <FieldError>
                  {copyText(formState.errors.plan[0] ?? "")}
                </FieldError>
              )}
            </FieldSet>
            <FieldSeparator />
            <Field data-invalid={!!formState.errors?.billingPeriod?.length}>
              <FieldLabel htmlFor="billingPeriod">
                {t("visitor.billingPeriod")}
              </FieldLabel>
              <Select
                name="billingPeriod"
                defaultValue={formState.values.billingPeriod}
                disabled={pending}
                aria-invalid={!!formState.errors?.billingPeriod?.length}
              >
                <SelectTrigger id="billingPeriod">
                  <SelectValue placeholder={t("ui.select")} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="monthly">
                    {t("visitor.monthly")}
                  </SelectItem>
                  <SelectItem value="yearly">{t("visitor.yearly")}</SelectItem>
                </SelectContent>
              </Select>
              <FieldDescription>
                {t("visitor.chooseHowOftenYouWantTo")}
              </FieldDescription>
              {formState.errors?.billingPeriod && (
                <FieldError>
                  {copyText(formState.errors.billingPeriod[0] ?? "")}
                </FieldError>
              )}
            </Field>
            <FieldSeparator />
            <FieldSet>
              <FieldLegend>{t("visitor.addOns")}</FieldLegend>
              <FieldDescription>
                {t("visitor.selectAdditionalFeaturesYouDLike")}
              </FieldDescription>
              <FieldGroup data-slot="checkbox-group">
                {addons.map((addon) => (
                  <Field
                    key={addon.id}
                    orientation="horizontal"
                    data-invalid={!!formState.errors?.addons?.length}
                  >
                    <Checkbox
                      id={addon.id}
                      name="addons"
                      value={addon.id}
                      defaultChecked={formState.values.addons.includes(
                        addon.id
                      )}
                      disabled={pending}
                      aria-invalid={!!formState.errors?.addons?.length}
                    />
                    <FieldContent>
                      <FieldLabel htmlFor={addon.id}>
                        {t(addonCopy[addon.id].titleKey)}
                      </FieldLabel>
                      <FieldDescription>
                        {t(addonCopy[addon.id].descriptionKey)}
                      </FieldDescription>
                    </FieldContent>
                  </Field>
                ))}
              </FieldGroup>
              {formState.errors?.addons && (
                <FieldError>
                  {copyText(formState.errors.addons[0] ?? "")}
                </FieldError>
              )}
            </FieldSet>
            <FieldSeparator />
            <Field orientation="horizontal">
              <FieldContent>
                <FieldLabel htmlFor="emailNotifications">
                  {t("ui.preferences.emailNotifications")}
                </FieldLabel>
                <FieldDescription>
                  {t("visitor.receiveEmailUpdatesAboutYourSubscription")}
                </FieldDescription>
              </FieldContent>
              <Switch
                id="emailNotifications"
                name="emailNotifications"
                defaultChecked={formState.values.emailNotifications}
                disabled={pending}
                aria-invalid={!!formState.errors?.emailNotifications?.length}
              />
            </Field>
          </FieldGroup>
        </Form>
      </CardContent>
      <CardFooter>
        <Field orientation="horizontal" className="justify-end">
          <Button type="submit" disabled={pending} form="subscription-form">
            {pending && <Spinner />}
            {t("homeCards.savePreferences")}
          </Button>
        </Field>
      </CardFooter>
    </Card>
  )
}
