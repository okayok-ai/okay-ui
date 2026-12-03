"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { BookmarkIcon } from "lucide-react"

import { Toggle } from "@/styles/radix-nova/ui/toggle"

export function ToggleDemo() {
  const { t } = useTranslations()
  return (
    <Toggle aria-label={t("examples.p0a57a196")} size="sm" variant="outline">
      <BookmarkIcon className="group-data-[state=on]/toggle:fill-foreground" />
      Bookmark
    </Toggle>
  )
}
