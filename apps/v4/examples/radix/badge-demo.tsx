"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Badge } from "@/styles/radix-nova/ui/badge"

export default function BadgeDemo() {
  const { t } = useTranslations()

  return (
    <div className="flex w-full flex-wrap justify-center gap-2">
      <Badge>{t("examples.shared.badge")}</Badge>
      <Badge variant="secondary">{t("examples.secondary")}</Badge>
      <Badge variant="destructive">{t("examples.destructive")}</Badge>
      <Badge variant="outline">{t("examples.outline")}</Badge>
    </div>
  )
}
