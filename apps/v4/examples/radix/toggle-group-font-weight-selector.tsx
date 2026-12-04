"use client"

import * as React from "react"

import { useTranslations } from "@/lib/i18n/use-translations"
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
  const [descriptionBefore, descriptionAfter] = t(
    "examples.toggleGroup.useToSetFontWeight"
  ).split("{code}")

  const [fontWeight, setFontWeight] = React.useState("normal")
  return (
    <Field>
      <FieldLabel>{t("examples.toggleGroup.fontWeight")}</FieldLabel>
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
          aria-label={t("examples.toggleGroup.light")}
          className="flex size-16 flex-col items-center justify-center rounded-xl"
        >
          <span className="text-2xl leading-none font-light">Aa</span>
          <span className="text-xs text-muted-foreground">
            {t("examples.toggleGroup.light")}
          </span>
        </ToggleGroupItem>
        <ToggleGroupItem
          value="normal"
          aria-label={t("examples.toggleGroup.normal")}
          className="flex size-16 flex-col items-center justify-center rounded-xl"
        >
          <span className="text-2xl leading-none font-normal">Aa</span>
          <span className="text-xs text-muted-foreground">
            {t("examples.toggleGroup.normal")}
          </span>
        </ToggleGroupItem>
        <ToggleGroupItem
          value="medium"
          aria-label={t("examples.shared.medium")}
          className="flex size-16 flex-col items-center justify-center rounded-xl"
        >
          <span className="text-2xl leading-none font-medium">Aa</span>
          <span className="text-xs text-muted-foreground">
            {t("examples.shared.medium")}
          </span>
        </ToggleGroupItem>
        <ToggleGroupItem
          value="bold"
          aria-label={t("examples.toggleGroup.bold")}
          className="flex size-16 flex-col items-center justify-center rounded-xl"
        >
          <span className="text-2xl leading-none font-bold">Aa</span>
          <span className="text-xs text-muted-foreground">
            {t("examples.toggleGroup.bold")}
          </span>
        </ToggleGroupItem>
      </ToggleGroup>
      <FieldDescription>
        {descriptionBefore}
        <code className="rounded-md bg-muted px-1 py-0.5 font-mono">
          font-{fontWeight}
        </code>
        {descriptionAfter}
      </FieldDescription>
    </Field>
  )
}
