"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Checkbox } from "@/registry/new-york-v4/ui/checkbox"
import { Label } from "@/registry/new-york-v4/ui/label"

export default function CheckboxDemo() {
  const { t } = useTranslations()

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-3">
        <Checkbox id="terms" />
        <Label htmlFor="terms">{t("examples.shared.acceptTermsAndConditions")}</Label>
      </div>
      <div className="flex items-start gap-3">
        <Checkbox id="terms-2" defaultChecked />
        <div className="grid gap-2">
          <Label htmlFor="terms-2">{t("examples.shared.acceptTermsAndConditions")}</Label>
          <p className="text-sm text-muted-foreground">
            {t("visitor.byClickingThisCheckboxYouAgree2")}
          </p>
        </div>
      </div>
      <div className="flex items-start gap-3">
        <Checkbox id="toggle" disabled />
        <Label htmlFor="toggle">{t("examples.enableNotifications")}</Label>
      </div>
      <Label className="flex items-start gap-3 rounded-lg border p-3 hover:bg-accent/50 has-[[aria-checked=true]]:border-blue-600 has-[[aria-checked=true]]:bg-blue-50 dark:has-[[aria-checked=true]]:border-blue-900 dark:has-[[aria-checked=true]]:bg-blue-950">
        <Checkbox
          id="toggle-2"
          defaultChecked
          className="data-[state=checked]:border-blue-600 data-[state=checked]:bg-blue-600 data-[state=checked]:text-white dark:data-[state=checked]:border-blue-700 dark:data-[state=checked]:bg-blue-700"
        />
        <div className="grid gap-1.5 font-normal">
          <p className="text-sm leading-none font-medium">
            {t("examples.enableNotifications")}
          </p>
          <p className="text-sm text-muted-foreground">
            {t("visitor.youCanEnableOrDisableNotifications")}
          </p>
        </div>
      </Label>
    </div>
  )
}
