"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
export default function TypographyH3() {
  const { t } = useTranslations()

  return (
    <h3 className="scroll-m-20 text-2xl font-semibold tracking-tight">
      {t("ui.typography.jokeTax")}
    </h3>
  )
}
