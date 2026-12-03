"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Button } from "@/registry/new-york-v4/ui/button"
import { Spinner } from "@/registry/new-york-v4/ui/spinner"

export default function ButtonLoading() {
  const { t } = useTranslations()

  return (
    <Button size="sm" variant="outline" disabled>
      <Spinner />
      {t("examples.submit")}
    </Button>
  )
}
