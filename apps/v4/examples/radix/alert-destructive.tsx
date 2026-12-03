"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { AlertCircleIcon } from "lucide-react"

import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/styles/radix-nova/ui/alert"

export default function AlertDestructive() {
  const { t } = useTranslations()
  return (
    <Alert variant="destructive" className="max-w-md">
      <AlertCircleIcon />
      <AlertTitle>{t("examples.pb1e8e75f")}</AlertTitle>
      <AlertDescription>
        Your payment could not be processed. Please check your payment method
        and try again.
      </AlertDescription>
    </Alert>
  )
}
