"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { BoldIcon, ItalicIcon, UnderlineIcon } from "lucide-react"

import {
  ToggleGroup,
  ToggleGroupItem,
} from "@/styles/aria-nova/ui/toggle-group"

export function ToggleGroupVertical() {
  const { t } = useTranslations()
  return (
    <ToggleGroup
      selectionMode="multiple"
      orientation="vertical"
      spacing={1}
      defaultSelectedKeys={["bold", "italic"]}
    >
      <ToggleGroupItem id="bold" aria-label={t("examples.toggle.bold")}>
        <BoldIcon />
      </ToggleGroupItem>
      <ToggleGroupItem id="italic" aria-label={t("examples.toggle.italic")}>
        <ItalicIcon />
      </ToggleGroupItem>
      <ToggleGroupItem id="underline" aria-label={t("examples.toggleGroup.toggleUnderline")}>
        <UnderlineIcon />
      </ToggleGroupItem>
    </ToggleGroup>
  )
}
