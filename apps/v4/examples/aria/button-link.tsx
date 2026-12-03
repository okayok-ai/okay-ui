"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Button } from "@/styles/aria-nova/ui/button"

export default function ButtonLink() {
  const { t } = useTranslations()

  return <Button variant="link">{t("examples.link")}</Button>
}
