"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Button } from "@/styles/radix-nova/ui/button"
import { Spinner } from "@/styles/radix-nova/ui/spinner"

export default function ButtonSpinner() {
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
