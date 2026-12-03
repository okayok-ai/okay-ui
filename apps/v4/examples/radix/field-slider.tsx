"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { fillMessage } from "@/lib/i18n/messages"

import * as React from "react"

import {
  Field,
  FieldDescription,
  FieldTitle,
} from "@/styles/radix-nova/ui/field"
import { Slider } from "@/styles/radix-nova/ui/slider"

export default function FieldSlider() {
  const { t } = useTranslations()
  const [value, setValue] = React.useState([200, 800])

  return (
    <Field className="w-full max-w-xs">
      <FieldTitle>{t("examples.field.priceRange")}</FieldTitle>
      <FieldDescription>
        {fillMessage(t("visitor.setYourBudgetRangeMinMax"), { min: value[0], max: value[1] })}
      </FieldDescription>
      <Slider
        value={value}
        onValueChange={(value) => setValue(value as [number, number])}
        max={1000}
        min={0}
        step={10}
        className="mt-2 w-full"
        aria-label={t("examples.field.priceRange")}
      />
    </Field>
  )
}
