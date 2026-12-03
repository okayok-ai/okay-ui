"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { BoldIcon, ItalicIcon, UnderlineIcon } from "lucide-react"

import {
  ToggleGroup,
  ToggleGroupItem,
} from "@/styles/radix-nova/ui/toggle-group"

export function ToggleGroupVertical() {
  const { t } = useTranslations()
  return (
    <ToggleGroup
      type="multiple"
      orientation="vertical"
      spacing={1}
      defaultValue={["bold", "italic"]}
    >
      <ToggleGroupItem value="bold" aria-label={t("examples.p89c9b295")}>
        <BoldIcon />
      </ToggleGroupItem>
      <ToggleGroupItem value="italic" aria-label={t("examples.p4b92b97e")}>
        <ItalicIcon />
      </ToggleGroupItem>
      <ToggleGroupItem value="underline" aria-label={t("examples.p7d514f17")}>
        <UnderlineIcon />
      </ToggleGroupItem>
    </ToggleGroup>
  )
}
