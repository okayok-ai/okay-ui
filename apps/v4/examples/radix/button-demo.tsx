"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { ArrowUpIcon } from "lucide-react"

import { Button } from "@/styles/radix-nova/ui/button"

export default function ButtonDemo() {
  const { t } = useTranslations()

  return (
    <div className="flex flex-wrap items-center gap-2 md:flex-row">
      <Button variant="outline">{t("examples.button")}</Button>
      <Button variant="outline" size="icon" aria-label={t("examples.submit")}>
        <ArrowUpIcon />
      </Button>
    </div>
  )
}
