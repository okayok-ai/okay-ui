"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
} from "@/styles/radix-nova/ui/field"
import { Switch } from "@/styles/radix-nova/ui/switch"

export function SwitchDescription() {
  const { t } = useTranslations()

  return (
    <Field orientation="horizontal" className="max-w-sm">
      <FieldContent>
        <FieldLabel htmlFor="switch-focus-mode">
          {t("examples.switch.shareAcrossDevices")}
        </FieldLabel>
        <FieldDescription>
          {t("visitor.focusIsSharedAcrossDevicesAnd")}
        </FieldDescription>
      </FieldContent>
      <Switch id="switch-focus-mode" />
    </Field>
  )
}
