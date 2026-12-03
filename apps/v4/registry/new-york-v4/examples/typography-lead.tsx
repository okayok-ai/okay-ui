"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
export default function TypographyLead() {
  const { t } = useTranslations()

  return (
    <p className="text-xl text-muted-foreground">
      {t("ui.typographyLead.modalDialogInterruptsUser")}
    </p>
  )
}
