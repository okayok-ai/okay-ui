"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Badge } from "@/styles/radix-nova/ui/badge"

export function BadgeVariants() {
  const { t } = useTranslations()

  return (
    <div className="flex flex-wrap gap-2">
      <Badge>{t("examples.defaultLabel")}</Badge>
      <Badge variant="secondary">{t("examples.secondary")}</Badge>
      <Badge variant="destructive">{t("examples.destructive")}</Badge>
      <Badge variant="outline">{t("examples.outline")}</Badge>
      <Badge variant="ghost">{t("examples.ghost")}</Badge>
    </div>
  )
}
