"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
export default function TypographyLarge() {
  const { t } = useTranslations()

  return <div className="text-lg font-semibold">{t("examples.sure")}</div>
}
