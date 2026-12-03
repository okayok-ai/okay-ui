"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Button } from "@/styles/aria-nova/ui/button"

export default function ButtonDefault() {
  const { t } = useTranslations()

  return <Button>{t("examples.button")}</Button>
}
