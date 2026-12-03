"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Button } from "@/styles/aria-nova/ui/button"

export default function ButtonSecondary() {
  const { t } = useTranslations()

  return <Button variant="secondary">{t("examples.secondary")}</Button>
}
