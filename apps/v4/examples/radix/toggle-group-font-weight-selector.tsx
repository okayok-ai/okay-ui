"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import * as React from "react"

import {
  Field,
  FieldDescription,
  FieldLabel,
} from "@/styles/radix-nova/ui/field"
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@/styles/radix-nova/ui/toggle-group"

export function ToggleGroupFontWeightSelector() {
  const { t } = useTranslations()

  const [fontWeight, setFontWeight] = React.useState("normal")
  return (
    <Field>
      <FieldLabel>{t("examples.pcafd7569")}</FieldLabel>
      <ToggleGroup
        type="single"
        value={fontWeight}
        onValueChange={(value) => setFontWeight(value)}
        variant="outline"
        spacing={2}
        size="lg"
      >
        <ToggleGroupItem
          value="light"
          aria-label={t("examples.light")}
          className="flex size-16 flex-col items-center justify-center rounded-xl"
        >
          <span className="text-2xl leading-none font-light">Aa</span>
          <span className="text-xs text-muted-foreground">{t("examples.light")}</span>
        </ToggleGroupItem>
        <ToggleGroupItem
          value="normal"
          aria-label={t("examples.p45e118d0")}
          className="flex size-16 flex-col items-center justify-center rounded-xl"
        >
          <span className="text-2xl leading-none font-normal">Aa</span>
          <span className="text-xs text-muted-foreground">{t("examples.p45e118d0")}</span>
        </ToggleGroupItem>
        <ToggleGroupItem
          value="medium"
          aria-label={t("examples.pd404968e")}
          className="flex size-16 flex-col items-center justify-center rounded-xl"
        >
          <span className="text-2xl leading-none font-medium">Aa</span>
          <span className="text-xs text-muted-foreground">{t("examples.pd404968e")}</span>
        </ToggleGroupItem>
        <ToggleGroupItem
          value="bold"
          aria-label={t("examples.p19e07430")}
          className="flex size-16 flex-col items-center justify-center rounded-xl"
        >
          <span className="text-2xl leading-none font-bold">Aa</span>
          <span className="text-xs text-muted-foreground">{t("examples.p19e07430")}</span>
        </ToggleGroupItem>
      </ToggleGroup>
      <FieldDescription>
        Use{" "}
        <code className="rounded-md bg-muted px-1 py-0.5 font-mono">
          font-{fontWeight}
        </code>{" "}
        to set the font weight.
      </FieldDescription>
    </Field>
  )
}
