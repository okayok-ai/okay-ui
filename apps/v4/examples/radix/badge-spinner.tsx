"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Badge } from "@/styles/radix-nova/ui/badge"
import { Spinner } from "@/styles/radix-nova/ui/spinner"

export function BadgeWithSpinner() {
  const { t } = useTranslations()

  return (
    <div className="flex flex-wrap gap-2">
      <Badge variant="destructive">
        <Spinner data-icon="inline-start" />
        {t("visitor.deleting")}
      </Badge>
      <Badge variant="secondary">
        {t("visitor.generating")}
        <Spinner data-icon="inline-end" />
      </Badge>
    </div>
  )
}
