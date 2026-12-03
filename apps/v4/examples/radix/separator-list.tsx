"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Separator } from "@/styles/radix-nova/ui/separator"

export function SeparatorList() {
  const { t } = useTranslations()
  return (
    <div className="flex w-full max-w-sm flex-col gap-2 text-sm">
      <dl className="flex items-center justify-between">
        <dt>{t("examples.p14d5c9fd")}</dt>
        <dd className="text-muted-foreground">{t("examples.p8ebccab1")}</dd>
      </dl>
      <Separator />
      <dl className="flex items-center justify-between">
        <dt>{t("examples.p18ced5c7")}</dt>
        <dd className="text-muted-foreground">{t("examples.p3d07afa1")}</dd>
      </dl>
      <Separator />
      <dl className="flex items-center justify-between">
        <dt>{t("examples.pe44739c3")}</dt>
        <dd className="text-muted-foreground">{t("examples.pd07e0988")}</dd>
      </dl>
    </div>
  )
}
