"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Label } from "@/registry/new-york-v4/ui/label"
import {
  RadioGroup,
  RadioGroupItem,
} from "@/registry/new-york-v4/ui/radio-group"

export default function RadioGroupDemo() {
  const { t } = useTranslations()

  return (
    <RadioGroup defaultValue="comfortable">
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
