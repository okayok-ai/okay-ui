"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { ArrowUpRightIcon } from "lucide-react"

import { Button } from "@/styles/radix-nova/ui/button"

export default function ButtonSize() {
  const { t } = useTranslations()

  return (
    <div className="flex flex-col items-start gap-8 sm:flex-row">
      <div className="flex items-start gap-2">
        <Button size="xs" variant="outline">
          {t("visitor.extraSmall")}
        </Button>
        <Button size="icon-xs" aria-label={t("examples.submit")} variant="outline">
          <ArrowUpRightIcon />
        </Button>
      </div>
      <div className="flex items-start gap-2">
        <Button size="sm" variant="outline">
          {t("examples.small")}</Button>
        <Button size="icon-sm" aria-label={t("examples.submit")} variant="outline">
          <ArrowUpRightIcon />
        </Button>
      </div>
      <div className="flex items-start gap-2">
        <Button variant="outline">{t("create.default")}</Button>
        <Button size="icon" aria-label={t("examples.submit")} variant="outline">
          <ArrowUpRightIcon />
        </Button>
      </div>
      <div className="flex items-start gap-2">
        <Button variant="outline" size="lg">
          {t("examples.large")}</Button>
        <Button size="icon-lg" aria-label={t("examples.submit")} variant="outline">
          <ArrowUpRightIcon />
        </Button>
      </div>
    </div>
  )
}
