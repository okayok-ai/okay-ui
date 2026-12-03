"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { AlertTriangleIcon } from "lucide-react"

import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/styles/radix-nova/ui/alert"

export default function AlertColors() {
  const { t } = useTranslations()
  return (
    <Alert className="max-w-md border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-900 dark:bg-amber-950 dark:text-amber-50">
      <AlertTriangleIcon />
      <AlertTitle>{t("examples.alert.subscriptionExpire3Days")}</AlertTitle>
      <AlertDescription>
        {t("visitor.renewNowToAvoidServiceInterruption")}
      </AlertDescription>
    </Alert>
  )
}
