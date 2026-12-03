"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { BadgeCheck, BookmarkIcon } from "lucide-react"

import { Badge } from "@/styles/radix-nova/ui/badge"

export function BadgeWithIconLeft() {
  const { t } = useTranslations()

  return (
    <div className="flex flex-wrap gap-2">
      <Badge variant="secondary">
        <BadgeCheck data-icon="inline-start" />
        {t("visitor.verified")}
      </Badge>
      <Badge variant="outline">
        {t("visitor.bookmark")}
        <BookmarkIcon data-icon="inline-end" />
      </Badge>
    </div>
  )
}
