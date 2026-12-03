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
      <AlertTitle>{t("examples.pa2fe42f2")}</AlertTitle>
      <AlertDescription>
        Enable it under your profile settings to get started.
      </AlertDescription>
      <AlertAction>
        <Button size="xs" variant="default">
          Enable
        </Button>
      </AlertAction>
    </Alert>
  )
}
