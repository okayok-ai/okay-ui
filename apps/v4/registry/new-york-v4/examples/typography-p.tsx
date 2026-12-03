"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
export default function TypographyP() {
  const { t } = useTranslations()

  return (
    <p className="leading-7 [&:not(:first-child)]:mt-6">
      {t("ui.typographyP.kingSeeingHowMuch")}
    </p>
  )
}
