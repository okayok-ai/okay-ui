"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Checkbox } from "@/registry/new-york-v4/ui/checkbox"

export default function CheckboxWithText() {
  const { t } = useTranslations()

  return (
    <div className="items-top flex gap-2">
      <Checkbox id="terms1" />
      <div className="grid gap-1.5 leading-none">
        <label
          htmlFor="terms1"
          className="text-sm leading-none font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
        >
          {t("examples.shared.acceptTermsAndConditions")}
        </label>
        <p className="text-sm text-muted-foreground">
          {t("visitor.youAgreeToOurTermsOf")}
        </p>
      </div>
    </div>
  )
}
