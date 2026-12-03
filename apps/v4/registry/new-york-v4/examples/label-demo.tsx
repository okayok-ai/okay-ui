"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Checkbox } from "@/registry/new-york-v4/ui/checkbox"
import { Label } from "@/registry/new-york-v4/ui/label"

export default function LabelDemo() {
  const { t } = useTranslations()

  return (
    <div>
      <div className="flex items-center space-x-2">
        <Checkbox id="terms" />
        <Label htmlFor="terms">{t("examples.shared.acceptTermsAndConditions")}</Label>
      </div>
    </div>
  )
}
