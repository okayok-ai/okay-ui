"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { ArrowUpRightIcon } from "lucide-react"

import { Badge } from "@/styles/aria-nova/ui/badge"

export function BadgeAsLink() {
  const { t } = useTranslations()

  return (
    <Badge render={(props) => <a {...props} href="#link" />}>
      {t("visitor.openLink")} <ArrowUpRightIcon data-icon="inline-end" />
    </Badge>
  )
}
