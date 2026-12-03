"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Label } from "@/styles/aria-nova/ui/label"
import { RadioGroup, RadioGroupItem } from "@/styles/aria-nova/ui/radio-group"

export function RadioGroupDemo() {
  const { t } = useTranslations()

  return (
    <RadioGroup
      aria-label={t("examples.pf9160c22")}
      defaultValue="comfortable"
      className="w-fit"
    >
      <div className="flex items-center gap-3">
        <RadioGroupItem value="default" id="r1" />
        <Label htmlFor="r1">{t("examples.defaultLabel")}</Label>
      </div>
      <div className="flex items-center gap-3">
        <RadioGroupItem value="comfortable" id="r2" />
        <Label htmlFor="r2">{t("examples.p2313707a")}</Label>
      </div>
      <div className="flex items-center gap-3">
        <RadioGroupItem value="compact" id="r3" />
        <Label htmlFor="r3">{t("examples.p1df39aa5")}</Label>
      </div>
    </RadioGroup>
  )
}
