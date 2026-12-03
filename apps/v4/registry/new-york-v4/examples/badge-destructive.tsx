"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Badge } from "@/registry/new-york-v4/ui/badge"

export default function BadgeDestructive() {
  const { t } = useTranslations()

  return <Badge variant="destructive">{t("examples.destructive")}</Badge>
}
