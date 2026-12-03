"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { AlertCircleIcon } from "lucide-react"

import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/registry/new-york-v4/ui/alert"

export default function AlertDestructive() {
  const { t } = useTranslations()

  return (
    <Alert variant="destructive">
      <AlertCircleIcon />
      <AlertTitle>{t("examples.shared.error")}</AlertTitle>
      <AlertDescription>
        {t("visitor.yourSessionHasExpiredPleaseLog")}
      </AlertDescription>
    </Alert>
  )
}
