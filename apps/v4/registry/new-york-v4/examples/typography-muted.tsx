"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
export default function TypographyMuted() {
  const { t } = useTranslations()

  return (
    <p className="text-sm text-muted-foreground">{t("examples.typography.enterYourEmailAddress")}</p>
  )
}
