"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
export default function TypographyBlockquote() {
  const { t } = useTranslations()

  return (
    <blockquote className="mt-6 border-l-2 pl-6 italic">
      {t("ui.typography.afterAllHeSaid")}
    </blockquote>
  )
}
