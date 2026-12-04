"use client"

import * as React from "react"

import { useTranslations } from "@/lib/i18n/use-translations"
import {
  Field,
  FieldDescription,
  FieldLabel,
} from "@/styles/aria-nova/ui/field"
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@/styles/aria-nova/ui/toggle-group"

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
        selectedKeys={[fontWeight]}
        onSelectionChange={(value) => setFontWeight([...value][0] as string)}
        variant="outline"
        spacing={2}
        size="lg"
      >
        <ToggleGroupItem
          id="light"
          aria-label={t("examples.toggleGroup.light")}
          className="flex size-16 flex-col items-center justify-center rounded-xl"
        >
          <span className="text-2xl leading-none font-light">Aa</span>
          <span className="text-xs text-muted-foreground">
            {t("examples.toggleGroup.light")}
          </span>
        </ToggleGroupItem>
        <ToggleGroupItem
          id="normal"
          aria-label={t("examples.toggleGroup.normal")}
          className="flex size-16 flex-col items-center justify-center rounded-xl"
        >
          <span className="text-2xl leading-none font-normal">Aa</span>
          <span className="text-xs text-muted-foreground">
            {t("examples.toggleGroup.normal")}
          </span>
        </ToggleGroupItem>
        <ToggleGroupItem
          id="medium"
          aria-label={t("examples.shared.medium")}
          className="flex size-16 flex-col items-center justify-center rounded-xl"
        >
          <span className="text-2xl leading-none font-medium">Aa</span>
          <span className="text-xs text-muted-foreground">
            {t("examples.shared.medium")}
          </span>
        </ToggleGroupItem>
        <ToggleGroupItem
          id="bold"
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
