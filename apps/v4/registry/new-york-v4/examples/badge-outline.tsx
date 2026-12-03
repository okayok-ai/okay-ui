"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Badge } from "@/registry/new-york-v4/ui/badge"

export default function BadgeOutline() {
  const { t } = useTranslations()

  return <Badge variant="outline">{t("examples.outline")}</Badge>
}
