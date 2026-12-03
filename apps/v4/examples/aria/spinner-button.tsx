"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Button } from "@/styles/aria-nova/ui/button"
import { Spinner } from "@/styles/aria-nova/ui/spinner"

export function SpinnerButton() {
  const { t } = useTranslations()

  return (
    <div className="flex flex-col items-center gap-4">
      <Button isDisabled size="sm">
        <Spinner data-icon="inline-start" />
        {t("visitor.loading")}
      </Button>
      <Button variant="outline" isDisabled size="sm">
        <Spinner data-icon="inline-start" />
        {t("examples.pleaseWait")}</Button>
      <Button variant="secondary" isDisabled size="sm">
        <Spinner data-icon="inline-start" />
        {t("ui.liveWaveform.processing")}
      </Button>
    </div>
  )
}
