"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Bold, Italic, Underline } from "lucide-react"

import {
  ToggleGroup,
  ToggleGroupItem,
} from "@/styles/base-nova/ui/toggle-group"

export function ToggleGroupDemo() {
  const { t } = useTranslations()
  return (
    <ToggleGroup variant="outline" multiple>
      <ToggleGroupItem value="bold" aria-label={t("examples.toggle.bold")}>
        <Bold />
      </ToggleGroupItem>
      <ToggleGroupItem value="italic" aria-label={t("examples.toggle.italic")}>
        <Italic />
      </ToggleGroupItem>
      <ToggleGroupItem value="strikethrough" aria-label={t("examples.toggleGroup.toggleStrikethrough")}>
        <Underline />
      </ToggleGroupItem>
    </ToggleGroup>
  )
}
