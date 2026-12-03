"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Button } from "@/registry/new-york-v4/ui/button"

export default function ButtonOutline() {
  const { t } = useTranslations()

  return <Button variant="outline">{t("examples.outline")}</Button>
}
