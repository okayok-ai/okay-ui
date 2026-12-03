"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldTitle,
} from "@/styles/radix-nova/ui/field"
import { Switch } from "@/styles/radix-nova/ui/switch"

export function SwitchChoiceCard() {
  const { t } = useTranslations()

  return (
    <FieldGroup className="w-full max-w-sm">
      <FieldLabel htmlFor="switch-share">
        <Field orientation="horizontal">
          <FieldContent>
            <FieldTitle>{t("examples.switch.shareAcrossDevices")}</FieldTitle>
            <FieldDescription>
              {t("visitor.focusIsSharedAcrossDevicesAnd")}
            </FieldDescription>
          </FieldContent>
          <Switch id="switch-share" />
        </Field>
      </FieldLabel>
      <FieldLabel htmlFor="switch-notifications">
        <Field orientation="horizontal">
          <FieldContent>
            <FieldTitle>{t("examples.enableNotifications")}</FieldTitle>
            <FieldDescription>
              {t("visitor.receiveNotificationsWhenFocusModeIs")}
            </FieldDescription>
          </FieldContent>
          <Switch id="switch-notifications" defaultChecked />
        </Field>
      </FieldLabel>
    </FieldGroup>
  )
}
