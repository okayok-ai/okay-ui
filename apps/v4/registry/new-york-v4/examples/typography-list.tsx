"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
export default function TypographyList() {
  const { t } = useTranslations()

  return (
    <ul className="my-6 ml-6 list-disc [&>li]:mt-2">
      <li>{t("ui.typography.levelPuns51st")}</li>
      <li>{t("ui.typography.levelJokes102nd")}</li>
      <li>{t("ui.typography.levelOneLiners3rd")}</li>
    </ul>
  )
}
