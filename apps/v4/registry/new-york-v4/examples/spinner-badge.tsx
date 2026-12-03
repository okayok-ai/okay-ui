"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Badge } from "@/registry/new-york-v4/ui/badge"
import { Spinner } from "@/registry/new-york-v4/ui/spinner"

export default function SpinnerBadge() {
  const { t } = useTranslations()

  return (
    <div className="flex items-center gap-4 [--radius:1.2rem]">
      <Badge>
        <Spinner />
        {t("visitor.syncing")}
      </Badge>
      <Badge variant="secondary">
        <Spinner />
        {t("visitor.updating")}
      </Badge>
      <Badge variant="outline">
        <Spinner />
        {t("ui.liveWaveform.processing")}
      </Badge>
    </div>
  )
}
