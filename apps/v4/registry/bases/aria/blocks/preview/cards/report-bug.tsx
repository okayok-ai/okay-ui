"use client"


import { useTranslations } from "@/lib/i18n/use-translations"
import { useCopy } from "@/lib/i18n/use-copy"
import { Button } from "@/registry/bases/aria/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/registry/bases/aria/ui/card"
import { Field, FieldGroup, FieldLabel } from "@/registry/bases/aria/ui/field"
import { Input } from "@/registry/bases/aria/ui/input"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/registry/bases/aria/ui/select"
import { Textarea } from "@/registry/bases/aria/ui/textarea"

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
              <Select defaultValue="medium">
                <SelectTrigger id="bug-severity" className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectItem id="critical">{copyText("Critical")}</SelectItem>
                    <SelectItem id="high">{copyText("High")}</SelectItem>
                    <SelectItem id="medium">{copyText("Medium")}</SelectItem>
                    <SelectItem id="low">{copyText("Low")}</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            </Field>
            <Field>
              <FieldLabel htmlFor="bug-component">{copyText("Component")}</FieldLabel>
              <Select defaultValue="dashboard">
                <SelectTrigger id="bug-component" className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectItem id="dashboard">{copyText("Dashboard")}</SelectItem>
                    <SelectItem id="auth">{copyText("Auth")}</SelectItem>
                    <SelectItem id="api">{t("examples.dropdownMenu.api")}</SelectItem>
                    <SelectItem id="billing">{copyText("Billing")}</SelectItem>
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
