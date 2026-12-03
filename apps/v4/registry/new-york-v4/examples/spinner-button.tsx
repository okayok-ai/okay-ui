"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Button } from "@/registry/new-york-v4/ui/button"
import { Spinner } from "@/registry/new-york-v4/ui/spinner"

export default function SpinnerButton() {
  const { t } = useTranslations()

  return (
    <div className="flex flex-col items-center gap-4">
      <Button disabled size="sm">
        <Spinner />
        {t("visitor.loading")}
      </Button>
      <Button variant="outline" disabled size="sm">
        <Spinner />
        {t("examples.pleaseWait")}
      </Button>
      <Button variant="secondary" disabled size="sm">
        <Spinner />
        {t("ui.liveWaveform.processing")}
      </Button>
    </div>
  )
}
