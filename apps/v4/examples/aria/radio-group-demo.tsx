"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Label } from "@/styles/aria-nova/ui/label"
import { RadioGroup, RadioGroupItem } from "@/styles/aria-nova/ui/radio-group"

export function RadioGroupDemo() {
  const { t } = useTranslations()

  return (
    <RadioGroup
      aria-label={t("examples.radioGroup.density")}
      defaultValue="comfortable"
      className="w-fit"
    >
      <div className="flex items-center gap-3">
        <RadioGroupItem value="default" id="r1" />
        <Label htmlFor="r1">{t("create.default")}</Label>
      </div>
      <div className="flex items-center gap-3">
        <RadioGroupItem value="comfortable" id="r2" />
        <Label htmlFor="r2">{t("examples.radioGroup.comfortable")}</Label>
      </div>
      <div className="flex items-center gap-3">
        <RadioGroupItem value="compact" id="r3" />
        <Label htmlFor="r3">{t("examples.radioGroup.compact")}</Label>
      </div>
    </RadioGroup>
  )
}
