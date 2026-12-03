"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Checkbox } from "@/styles/radix-nova/ui/checkbox"
import { Label } from "@/styles/radix-nova/ui/label"

export default function LabelDemo() {
  const { t } = useTranslations()
  return (
    <div className="flex gap-2">
      <Checkbox id="terms" />
      <Label htmlFor="terms">{t("examples.shared.acceptTermsAndConditions")}</Label>
    </div>
  )
}
