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
import { Checkbox } from "@/registry/bases/ui-sdk/ui/checkbox"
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

export function ShippingAddress() {
  const { t } = useTranslations()

  const copyText = useCopy()

  return (
    <Card>
      <CardHeader>
        <CardTitle>{copyText("Shipping Address")}</CardTitle>
        <CardDescription>{copyText("Where should we deliver?")}</CardDescription>
      </CardHeader>
      <CardContent>
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="shipping-street">{copyText("Street address")}</FieldLabel>
            <Input id="shipping-street" placeholder={copyText("123 Main Street")} />
          </Field>
          <Field>
            <FieldLabel htmlFor="shipping-apt">{copyText("Apt / Suite")}</FieldLabel>
            <Input id="shipping-apt" placeholder={copyText("Apt 4B")} />
          </Field>
          <FieldGroup className="grid grid-cols-2">
            <Field>
              <FieldLabel htmlFor="shipping-city">{copyText("City")}</FieldLabel>
              <Input id="shipping-city" placeholder={copyText("San Francisco")} />
            </Field>
            <Field>
              <FieldLabel htmlFor="shipping-state">{copyText("State")}</FieldLabel>
              <Select
                items={[
                  { label: copyText("California"), value: "CA" },
                  { label: copyText("New York"), value: "NY" },
                  { label: copyText("Texas"), value: "TX" },
                ]}
                defaultValue="CA"
              >
                <SelectTrigger id="shipping-state" className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectItem value="CA">{copyText("California")}</SelectItem>
                    <SelectItem value="NY">{copyText("New York")}</SelectItem>
                    <SelectItem value="TX">{copyText("Texas")}</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            </Field>
          </FieldGroup>
          <FieldGroup className="grid grid-cols-2">
            <Field>
              <FieldLabel htmlFor="shipping-zip">{copyText("ZIP Code")}</FieldLabel>
              <Input id="shipping-zip" placeholder="94102" />
            </Field>
            <Field>
              <FieldLabel htmlFor="shipping-country">{copyText("Country")}</FieldLabel>
              <Select
                items={[
                  { label: copyText("United States"), value: "US" },
                  { label: copyText("Canada"), value: "CA" },
                  { label: copyText("United Kingdom"), value: "UK" },
                ]}
                defaultValue="US"
              >
                <SelectTrigger id="shipping-country" className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectItem value="US">{copyText("United States")}</SelectItem>
                    <SelectItem value="CA">{copyText("Canada")}</SelectItem>
                    <SelectItem value="UK">{copyText("United Kingdom")}</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            </Field>
          </FieldGroup>
          <Field orientation="horizontal">
            <Checkbox id="shipping-save" defaultChecked />
            <FieldLabel htmlFor="shipping-save" className="font-normal">
              {copyText("Save as default address")} </FieldLabel>
          </Field>
        </FieldGroup>
      </CardContent>
      <CardFooter>
        <Button variant="outline" size="sm">
          {copyText("Cancel")} </Button>
        <Button size="sm" className="ml-auto">
          {copyText("Save Address")} </Button>
      </CardFooter>
    </Card>
  )
}
