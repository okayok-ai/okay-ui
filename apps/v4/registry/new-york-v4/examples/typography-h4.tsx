"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
export default function TypographyH4() {
  const { t } = useTranslations()

  return (
    <h4 className="scroll-m-20 text-xl font-semibold tracking-tight">
      {t("ui.typographyH4.peopleStoppedTellingJokes")}
    </h4>
  )
}
