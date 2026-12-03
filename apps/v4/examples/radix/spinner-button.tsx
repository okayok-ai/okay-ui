"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Button } from "@/styles/radix-nova/ui/button"
import { Spinner } from "@/styles/radix-nova/ui/spinner"

export function SpinnerButton() {
  const { t } = useTranslations()

  return (
    <div className="flex flex-col items-center gap-4">
      <Button disabled size="sm">
        <Spinner data-icon="inline-start" />
        {t("visitor.loading")}
      </Button>
      <Button variant="outline" disabled size="sm">
        <Spinner data-icon="inline-start" />
        {t("examples.pleaseWait")}</Button>
      <Button variant="secondary" disabled size="sm">
        <Spinner data-icon="inline-start" />
        {t("ui.liveWaveform.processing")}
      </Button>
    </div>
  )
}
