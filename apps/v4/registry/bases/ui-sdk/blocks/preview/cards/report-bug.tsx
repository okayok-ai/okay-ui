"use client"


import { useTranslations } from "@/lib/i18n/use-translations"
import { useCopy } from "@/lib/i18n/use-copy"
import { Button } from "@/registry/bases/ui-sdk/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/registry/bases/ui-sdk/ui/card"
import { Field, FieldGroup, FieldLabel } from "@/registry/bases/ui-sdk/ui/field"
import { Input } from "@/registry/bases/ui-sdk/ui/input"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/registry/bases/ui-sdk/ui/select"
import { Textarea } from "@/registry/bases/ui-sdk/ui/textarea"

export function ReportBug() {
  const { t } = useTranslations()

  const copyText = useCopy()

  return (
    <Card>
      <CardHeader>
        <CardTitle>{copyText("Report Bug")}</CardTitle>
        <CardDescription>{copyText("Help us fix issues faster.")}</CardDescription>
      </CardHeader>
      <CardContent>
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="bug-title">{copyText("Title")}</FieldLabel>
            <Input
              id="bug-title"
              placeholder={copyText("Brief description of the issue")}
            />
          </Field>
          <div className="grid grid-cols-2 gap-3">
            <Field>
              <FieldLabel htmlFor="bug-severity">{copyText("Severity")}</FieldLabel>
              <Select
                items={[
                  { label: copyText("Critical"), value: "critical" },
                  { label: copyText("High"), value: "high" },
                  { label: copyText("Medium"), value: "medium" },
                  { label: copyText("Low"), value: "low" },
                ]}
                defaultValue="medium"
              >
                <SelectTrigger id="bug-severity" className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectItem value="critical">{copyText("Critical")}</SelectItem>
                    <SelectItem value="high">{copyText("High")}</SelectItem>
                    <SelectItem value="medium">{copyText("Medium")}</SelectItem>
                    <SelectItem value="low">{copyText("Low")}</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            </Field>
            <Field>
              <FieldLabel htmlFor="bug-component">{copyText("Component")}</FieldLabel>
              <Select
                items={[
                  { label: copyText("Dashboard"), value: "dashboard" },
                  { label: copyText("Auth"), value: "auth" },
                  { label: "API", value: "api" },
                  { label: copyText("Billing"), value: "billing" },
                ]}
                defaultValue="dashboard"
              >
                <SelectTrigger id="bug-component" className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectItem value="dashboard">{copyText("Dashboard")}</SelectItem>
                    <SelectItem value="auth">{copyText("Auth")}</SelectItem>
                    <SelectItem value="api">{t("examples.dropdownMenu.api")}</SelectItem>
                    <SelectItem value="billing">{copyText("Billing")}</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            </Field>
          </div>
          <Field>
            <FieldLabel htmlFor="bug-steps">{copyText("Steps to reproduce")}</FieldLabel>
            <Textarea
              id="bug-steps"
              placeholder={copyText("1. Go to 2. Click on 3. Observe...")}
              className="min-h-24 resize-none"
            />
          </Field>
        </FieldGroup>
      </CardContent>
      <CardFooter>
        <Field
          orientation="horizontal"
          className="justify-end style-sera:justify-center"
        >
          <Button variant="outline" className="style-sera:flex-1">
            {copyText("Attach File")} </Button>
          <Button className="style-sera:flex-1">{copyText("Submit Bug")}</Button>
        </Field>
      </CardFooter>
    </Card>
  )
}
