"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Badge } from "@/registry/new-york-v4/ui/badge"

export default function BadgeSecondary() {
  const { t } = useTranslations()

  return <Badge variant="secondary">{t("examples.secondary")}</Badge>
}
