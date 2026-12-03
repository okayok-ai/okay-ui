"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { BookmarkIcon } from "lucide-react"

import { Toggle } from "@/styles/aria-nova/ui/toggle"

export function ToggleDemo() {
  const { t } = useTranslations()
  return (
    <Toggle aria-label={t("examples.toggle.bookmark")} size="sm" variant="outline">
      <BookmarkIcon className="group-aria-pressed/toggle:fill-foreground" />
      {t("visitor.bookmark")}
    </Toggle>
  )
}
