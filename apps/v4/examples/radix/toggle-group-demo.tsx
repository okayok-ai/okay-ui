"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Bold, Italic, Underline } from "lucide-react"

import {
  ToggleGroup,
  ToggleGroupItem,
} from "@/styles/radix-nova/ui/toggle-group"

export function ToggleGroupDemo() {
  const { t } = useTranslations()
  return (
    <ToggleGroup variant="outline" type="multiple">
      <ToggleGroupItem value="bold" aria-label={t("examples.p89c9b295")}>
        <Bold />
      </ToggleGroupItem>
      <ToggleGroupItem value="italic" aria-label={t("examples.p4b92b97e")}>
        <Italic />
      </ToggleGroupItem>
      <ToggleGroupItem value="strikethrough" aria-label={t("examples.pd42925c9")}>
        <Underline />
      </ToggleGroupItem>
    </ToggleGroup>
  )
}
