"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
export default function TypographyH1() {
  const { t } = useTranslations()

  return (
    <h1 className="scroll-m-20 text-center text-4xl font-extrabold tracking-tight text-balance">
      {t("ui.typography.taxingLaughterJokeTax")}
    </h1>
  )
}
