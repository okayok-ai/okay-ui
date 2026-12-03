"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { BoldIcon, ItalicIcon } from "lucide-react"

import { Toggle } from "@/styles/radix-nova/ui/toggle"

export function ToggleOutline() {
  const { t } = useTranslations()
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Toggle variant="outline" aria-label={t("examples.p4b92b97e")}>
        <ItalicIcon />
        Italic
      </Toggle>
      <Toggle variant="outline" aria-label={t("examples.p89c9b295")}>
        <BoldIcon />
        Bold
      </Toggle>
    </div>
  )
}
