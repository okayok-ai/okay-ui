"use client"

import { useTranslations } from "@/lib/i18n/use-translations"


import { useCopy } from "@/lib/i18n/use-copy"
import { Button } from "@/registry/bases/ui-sdk/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/registry/bases/ui-sdk/ui/card"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
  FieldTitle,
} from "@/registry/bases/ui-sdk/ui/field"
import { Input } from "@/registry/bases/ui-sdk/ui/input"
import {
  RadioGroup,
  RadioGroupItem,
} from "@/registry/bases/ui-sdk/ui/radio-group"
import { IconPlaceholder } from "@/app/(create)/components/icon-placeholder"

export function ReceivingMethod() {
  const { t } = useTranslations()

  const copyText = useCopy()

  return (
    <Card>
      <CardHeader>
        <CardDescription>{copyText("Payout Preferences")}</CardDescription>
        <CardTitle>{copyText("Receiving Method")}</CardTitle>
        <CardAction>
          <Button variant="ghost" size="icon-sm" className="bg-muted">
            <IconPlaceholder
              lucide="XIcon"
              tabler="IconX"
              hugeicons="Cancel01Icon"
              phosphor="XIcon"
              remixicon="RiCloseLine"
            />
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="account-holder">
              {copyText("Account Holder Name")} </FieldLabel>
            <Input
              id="account-holder"
              defaultValue="Synthetic Horizons Music LLC"
            />
          </Field>
          <FieldSet>
            <FieldLegend variant="label">{copyText("Receiving Method")}</FieldLegend>
            <RadioGroup
              defaultValue="bank"
              className="grid grid-cols-1 items-start gap-3 md:grid-cols-2 style-sera:grid-cols-1"
            >
              <FieldLabel htmlFor="method-bank">
                <Field orientation="horizontal" className="pb-2.5">
                  <RadioGroupItem value="bank" id="method-bank" />
                  <FieldContent>
                    <FieldTitle>{copyText("Bank Transfer")}</FieldTitle>
                    <FieldDescription>{copyText("SWIFT / IBAN")}</FieldDescription>
                  </FieldContent>
                </Field>
              </FieldLabel>
              <FieldLabel htmlFor="method-paypal">
                <Field orientation="horizontal" className="pb-2.5">
                  <RadioGroupItem value="paypal" id="method-paypal" />
                  <FieldContent>
                    <FieldTitle>PayPal</FieldTitle>
                    <FieldDescription className="line-clamp-1">
                      {copyText("Instant Payout")} </FieldDescription>
                  </FieldContent>
                </Field>
              </FieldLabel>
            </RadioGroup>
          </FieldSet>
          <Field>
            <FieldLabel htmlFor="iban">{copyText("IBAN / Account Number")}</FieldLabel>
            <Input id="iban" placeholder="DE89 3704 0044 ...." />
          </Field>
        </FieldGroup>
      </CardContent>
      <CardFooter>
        <Button className="w-full" disabled>
          {copyText("Save Payout Settings")} </Button>
      </CardFooter>
    </Card>
  )
}
