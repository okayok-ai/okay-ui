"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Italic } from "lucide-react"

import { Toggle } from "@/registry/new-york-v4/ui/toggle"

export default function ToggleWithText() {
  const { t } = useTranslations()

  return (
    <Toggle aria-label="Toggle italic">
      <Italic />
      {t("ui.italic")}
    </Toggle>
  )
}
