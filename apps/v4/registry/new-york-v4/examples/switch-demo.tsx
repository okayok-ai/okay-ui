"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Label } from "@/registry/new-york-v4/ui/label"
import { Switch } from "@/registry/new-york-v4/ui/switch"

export default function SwitchDemo() {
  const { t } = useTranslations()

  return (
    <div className="flex items-center space-x-2">
      <Switch id="airplane-mode" />
      <Label htmlFor="airplane-mode">{t("examples.switch.airplaneMode")}</Label>
    </div>
  )
}
