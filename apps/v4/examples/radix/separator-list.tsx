"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Separator } from "@/styles/radix-nova/ui/separator"

export function SeparatorList() {
  const { t } = useTranslations()
  return (
    <div className="flex w-full max-w-sm flex-col gap-2 text-sm">
      <dl className="flex items-center justify-between">
        <dt>{t("examples.shared.item1")}</dt>
        <dd className="text-muted-foreground">{t("examples.separator.value1")}</dd>
      </dl>
      <Separator />
      <dl className="flex items-center justify-between">
        <dt>{t("examples.shared.item2")}</dt>
        <dd className="text-muted-foreground">{t("examples.separator.value2")}</dd>
      </dl>
      <Separator />
      <dl className="flex items-center justify-between">
        <dt>{t("examples.shared.item3")}</dt>
        <dd className="text-muted-foreground">{t("examples.separator.value3")}</dd>
      </dl>
    </div>
  )
}
