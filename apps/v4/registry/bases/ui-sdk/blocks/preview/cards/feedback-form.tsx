"use client"

import { useTranslations } from "@/lib/i18n/use-translations"


import { useCopy } from "@/lib/i18n/use-copy"
import { Button } from "@/registry/bases/ui-sdk/ui/button"
import { Card, CardContent, CardFooter } from "@/registry/bases/ui-sdk/ui/card"
import { Field, FieldGroup, FieldLabel } from "@/registry/bases/ui-sdk/ui/field"
import {
  NativeSelect,
  NativeSelectOption,
} from "@/registry/bases/ui-sdk/ui/native-select"
import { Textarea } from "@/registry/bases/ui-sdk/ui/textarea"

export function FeedbackForm() {
  const { t } = useTranslations()

  const copyText = useCopy()

  return (
    <Card>
      <CardContent>
        <form id="feedback-form">
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="topic">{copyText("Topic")}</FieldLabel>
              <NativeSelect id="topic">
                <NativeSelectOption value="">{copyText("Select a topic")}</NativeSelectOption>
                <NativeSelectOption value="ai">AI</NativeSelectOption>
                <NativeSelectOption value="accounts-and-access-controls">
                  {copyText("Accounts and Access Controls")} </NativeSelectOption>
                <NativeSelectOption value="billing">{copyText("Billing")}</NativeSelectOption>
                <NativeSelectOption value="cdn">
                  {copyText("CDN (Firewall, Caching)")} </NativeSelectOption>
                <NativeSelectOption value="ci-cd">
                  {copyText("CI/CD (Builds, Deployments, Environment Variables)")} </NativeSelectOption>
                <NativeSelectOption value="dashboard-interface">
                  {copyText("Dashboard Interface (Navigation, UI Issues)")} </NativeSelectOption>
                <NativeSelectOption value="domains">{copyText("Domains")}</NativeSelectOption>
                <NativeSelectOption value="frameworks">
                  {copyText("Frameworks")} </NativeSelectOption>
                <NativeSelectOption value="marketplace-and-integrations">
                  {copyText("Marketplace and Integrations")} </NativeSelectOption>
                <NativeSelectOption value="observability">
                  {copyText("Observability (Observability, Logs, Monitoring)")} </NativeSelectOption>
                <NativeSelectOption value="storage">{copyText("Storage")}</NativeSelectOption>
              </NativeSelect>
            </Field>
            <Field>
              <FieldLabel htmlFor="feedback">{copyText("Feedback")}</FieldLabel>
              <Textarea
                id="feedback"
                placeholder={copyText("Your feedback helps us improve...")}
              />
            </Field>
          </FieldGroup>
        </form>
      </CardContent>
      <CardFooter>
        <Button
          type="submit"
          form="feedback-form"
          className="style-sera:w-full"
        >
          {copyText("Submit")} </Button>
      </CardFooter>
    </Card>
  )
}
