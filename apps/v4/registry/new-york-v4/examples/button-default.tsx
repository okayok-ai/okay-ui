"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Button } from "@/registry/new-york-v4/ui/button"

export default function ButtonDefault() {
  const { t } = useTranslations()

  return <Button>{t("examples.button")}</Button>
}
