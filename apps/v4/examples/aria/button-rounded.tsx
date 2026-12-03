"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { ArrowUpIcon } from "lucide-react"

import { Button } from "@/styles/aria-nova/ui/button"

export default function ButtonRounded() {
  const { t } = useTranslations()
  return (
    <div className="flex gap-2">
      <Button className="rounded-full">{t("common.getStarted")}</Button>
      <Button variant="outline" size="icon" className="rounded-full">
        <ArrowUpIcon />
      </Button>
    </div>
  )
}
