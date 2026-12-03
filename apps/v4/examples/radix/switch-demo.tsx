"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Label } from "@/styles/radix-nova/ui/label"
import { Switch } from "@/styles/radix-nova/ui/switch"

export function SwitchDemo() {
  const { t } = useTranslations()
  return (
    <div className="flex items-center space-x-2">
      <Switch id="airplane-mode" />
      <Label htmlFor="airplane-mode">{t("examples.p1f6bd4c6")}</Label>
    </div>
  )
}
