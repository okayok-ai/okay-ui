"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Separator } from "@/styles/radix-nova/ui/separator"

export function SeparatorVertical() {
  const { t } = useTranslations()
  return (
    <div className="flex h-5 items-center gap-4 text-sm">
      <div>{t("examples.separator.blog")}</div>
      <Separator orientation="vertical" />
      <div>{t("nav.docs")}</div>
      <Separator orientation="vertical" />
      <div>{t("examples.separator.source")}</div>
    </div>
  )
}
