"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { BoldIcon, ItalicIcon } from "lucide-react"

import { Toggle } from "@/styles/radix-nova/ui/toggle"

export function ToggleOutline() {
  const { t } = useTranslations()
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Toggle variant="outline" aria-label={t("examples.toggle.italic")}>
        <ItalicIcon />
        {t("ui.italic")}
      </Toggle>
      <Toggle variant="outline" aria-label={t("examples.toggle.bold")}>
        <BoldIcon />
        {t("examples.toggleGroup.bold")}
      </Toggle>
    </div>
  )
}
