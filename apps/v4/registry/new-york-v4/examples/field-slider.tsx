"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { fillMessage } from "@/lib/i18n/messages"
import { useState } from "react"

import {
  Field,
  FieldDescription,
  FieldTitle,
} from "@/registry/new-york-v4/ui/field"
import { Slider } from "@/registry/new-york-v4/ui/slider"

export default function FieldSlider() {
  const { t } = useTranslations()

  const [value, setValue] = useState([200, 800])
  return (
    <div className="w-full max-w-md">
      <Field>
        <FieldTitle>{t("examples.field.priceRange")}</FieldTitle>
        <FieldDescription>
          {fillMessage(t("visitor.setYourBudgetRangeMinMax"), { min: value[0], max: value[1] })}
        </FieldDescription>
        <Slider
          value={value}
          onValueChange={setValue}
          max={1000}
          min={0}
          step={10}
          className="mt-2 w-full"
          aria-label="Price Range"
        />
      </Field>
    </div>
  )
}
