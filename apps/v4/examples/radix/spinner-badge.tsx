"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Badge } from "@/styles/radix-nova/ui/badge"
import { Spinner } from "@/styles/radix-nova/ui/spinner"

export function SpinnerBadge() {
  const { t } = useTranslations()

  return (
    <div className="flex items-center gap-4 [--radius:1.2rem]">
      <Badge>
        <Spinner data-icon="inline-start" />
        {t("visitor.syncing")}
      </Badge>
      <Badge variant="secondary">
        <Spinner data-icon="inline-start" />
        {t("visitor.updating")}
      </Badge>
      <Badge variant="outline">
        <Spinner data-icon="inline-start" />
        {t("ui.liveWaveform.processing")}
      </Badge>
    </div>
  )
}
