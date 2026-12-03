"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
export function TypographySmall() {
  const { t } = useTranslations()
  return (
    <small className="text-sm leading-none font-medium">{t("examples.pc94d3175")}</small>
  )
}
