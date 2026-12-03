"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { ItalicIcon } from "lucide-react"

import { Toggle } from "@/styles/radix-nova/ui/toggle"

export function ToggleText() {
  const { t } = useTranslations()
  return (
    <Toggle aria-label={t("examples.p4b92b97e")}>
      <ItalicIcon />
      Italic
    </Toggle>
  )
}
