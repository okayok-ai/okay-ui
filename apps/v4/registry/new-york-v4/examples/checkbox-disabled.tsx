"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Checkbox } from "@/registry/new-york-v4/ui/checkbox"

export default function CheckboxDisabled() {
  const { t } = useTranslations()

  return (
    <div className="flex items-center space-x-2">
      <Checkbox id="terms2" disabled />
      <label
        htmlFor="terms2"
        className="text-sm leading-none font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
      >
        {t("examples.shared.acceptTermsAndConditions")}
      </label>
    </div>
  )
}
