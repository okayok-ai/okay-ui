"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import {
  Alert,
  AlertAction,
  AlertDescription,
  AlertTitle,
} from "@/styles/radix-nova/ui/alert"
import { Button } from "@/styles/radix-nova/ui/button"

export default function AlertActionExample() {
  const { t } = useTranslations()
  return (
    <Alert className="max-w-md">
      <AlertTitle>{t("examples.alert.darkModeNowAvailable")}</AlertTitle>
      <AlertDescription>
        {t("visitor.enableItUnderYourProfileSettings")}
      </AlertDescription>
      <AlertAction>
        <Button size="xs" variant="default">
          {t("ui.uiElements.enable")}
        </Button>
      </AlertAction>
    </Alert>
  )
}
