"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
export default function TypographyH2() {
  const { t } = useTranslations()

  return (
    <h2 className="scroll-m-20 border-b pb-2 text-3xl font-semibold tracking-tight first:mt-0">
      {t("ui.typographyH2.peopleOfTheKingdom")}
    </h2>
  )
}
