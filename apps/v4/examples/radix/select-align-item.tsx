"use client"

import { useTranslations } from "@/lib/i18n/use-translations"

import * as React from "react"

import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/styles/radix-nova/ui/field"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/styles/radix-nova/ui/select"
import { Switch } from "@/styles/radix-nova/ui/switch"

export function SelectAlignItem() {
  const { t } = useTranslations()
  const [alignItemWithTrigger, setAlignItemWithTrigger] = React.useState(true)

  return (
    <FieldGroup className="w-full max-w-xs">
      <Field orientation="horizontal">
        <FieldContent>
          <FieldLabel htmlFor="align-item">{t("examples.select.alignItem")}</FieldLabel>
          <FieldDescription>
            {t("visitor.toggleToAlignTheItemWith")}
          </FieldDescription>
        </FieldContent>
        <Switch
          id="align-item"
          checked={alignItemWithTrigger}
          onCheckedChange={setAlignItemWithTrigger}
        />
      </Field>
      <Field>
        <Select defaultValue="banana">
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent
            position={alignItemWithTrigger ? "item-aligned" : "popper"}
          >
            <SelectGroup>
              <SelectItem value="apple">{t("homeCards.apple")}</SelectItem>
              <SelectItem value="banana">{t("homeCards.banana")}</SelectItem>
              <SelectItem value="blueberry">{t("examples.shared.blueberry")}</SelectItem>
              <SelectItem value="grapes">{t("examples.select.grapes")}</SelectItem>
              <SelectItem value="pineapple">{t("examples.select.pineapple")}</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </Field>
    </FieldGroup>
  )
}
