"use client"

import { useTranslations } from "@/lib/i18n/use-translations"


import { useCopy } from "@/lib/i18n/use-copy"
import { Button } from "@/registry/bases/radix/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/registry/bases/radix/ui/card"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/registry/bases/radix/ui/field"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/registry/bases/radix/ui/select"
import { Switch } from "@/registry/bases/radix/ui/switch"
import { IconPlaceholder } from "@/app/(create)/components/icon-placeholder"

export function Preferences() {
  const { t } = useTranslations()

  const copyText = useCopy()

  return (
    <Card>
      <CardHeader>
        <CardTitle>{copyText("Preferences")}</CardTitle>
        <CardDescription>
          {copyText("Manage your account settings and notifications.")} </CardDescription>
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
            <FieldLabel htmlFor="default-currency">{copyText("Default Currency")}</FieldLabel>
            <Select defaultValue="usd">
              <SelectTrigger id="default-currency" className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectItem value="usd">
                    {copyText("USD — United States Dollar")} </SelectItem>
                  <SelectItem value="eur">{copyText("EUR — Euro")}</SelectItem>
                  <SelectItem value="gbp">{copyText("GBP — British Pound")}</SelectItem>
                  <SelectItem value="jpy">{copyText("JPY — Japanese Yen")}</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          </Field>
          <FieldSeparator className="-my-4 style-sera:hidden" />
          <Field orientation="horizontal">
            <FieldContent>
              <FieldLabel htmlFor="public-statistics">
                {copyText("Public Statistics")} </FieldLabel>
              <FieldDescription>
                {copyText("Allow others to see your total stream count and listening activity")} </FieldDescription>
            </FieldContent>
            <Switch id="public-statistics" defaultChecked />
          </Field>
          <FieldSeparator className="-my-4 style-sera:hidden" />
          <Field orientation="horizontal">
            <FieldContent>
              <FieldLabel htmlFor="email-notifications">
                {copyText("Email Notifications")} </FieldLabel>
              <FieldDescription>
                {copyText("Monthly royalty reports and distribution updates")} </FieldDescription>
            </FieldContent>
            <Switch id="email-notifications" defaultChecked />
          </Field>
        </FieldGroup>
      </CardContent>
      <CardFooter>
        <Button variant="outline">{copyText("Reset")}</Button>
        <Button className="ml-auto">{copyText("Save Preferences")}</Button>
      </CardFooter>
    </Card>
  )
}
