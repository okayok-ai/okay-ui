"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Button } from "@/styles/base-nova/ui/button"
import { Spinner } from "@/styles/base-nova/ui/spinner"

export default function ButtonLoading() {
  const { t } = useTranslations()

  return (
    <div className="flex gap-2">
      <Button variant="outline" disabled>
        <Spinner data-icon="inline-start" />
        {t("visitor.generating")}
      </Button>
      <Button variant="secondary" disabled>
        {t("visitor.downloading")}
        <Spinner data-icon="inline-start" />
      </Button>
    </div>
  )
}
