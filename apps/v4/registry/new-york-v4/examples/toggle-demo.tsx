"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { BookmarkIcon } from "lucide-react"

import { Toggle } from "@/registry/new-york-v4/ui/toggle"

export default function ToggleDemo() {
  const { t } = useTranslations()

  return (
    <Toggle
      aria-label="Toggle bookmark"
      size="sm"
      variant="outline"
      className="data-[state=on]:bg-transparent data-[state=on]:*:[svg]:fill-blue-500 data-[state=on]:*:[svg]:stroke-blue-500"
    >
      <BookmarkIcon />
      {t("visitor.bookmark")}
    </Toggle>
  )
}
