"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Button } from "@/styles/radix-nova/ui/button"

export default function ButtonGhost() {
  const { t } = useTranslations()

  return <Button variant="ghost">{t("examples.ghost")}</Button>
}
