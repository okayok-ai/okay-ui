"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
export default function TypographySmall() {
  const { t } = useTranslations()

  return (
    <small className="text-sm leading-none font-medium">{t("examples.typography.emailAddress")}</small>
  )
}
