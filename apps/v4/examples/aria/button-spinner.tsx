"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Button } from "@/styles/aria-nova/ui/button"
import { Spinner } from "@/styles/aria-nova/ui/spinner"

export default function ButtonLoading() {
  const { t } = useTranslations()

  return (
    <div className="flex gap-2">
      <Button variant="outline" isDisabled>
        <Spinner data-icon="inline-start" />
        {t("visitor.generating")}
      </Button>
      <Button variant="secondary" isDisabled>
        {t("visitor.downloading")}
        <Spinner data-icon="inline-start" />
      </Button>
    </div>
  )
}
