"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { CheckCircle2Icon, InfoIcon } from "lucide-react"

import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/styles/radix-nova/ui/alert"

export default function AlertDemo() {
  const { t } = useTranslations()
  return (
    <div className="grid w-full max-w-md items-start gap-4">
      <Alert>
        <CheckCircle2Icon />
        <AlertTitle>{t("examples.alert.paymentSuccessful")}</AlertTitle>
        <AlertDescription>
          {t("visitor.yourPaymentOf2999Has")}
        </AlertDescription>
      </Alert>
      <Alert>
        <InfoIcon />
        <AlertTitle>{t("examples.alert.newFeatureAvailable")}</AlertTitle>
        <AlertDescription>
          {t("visitor.weVeAddedDarkModeSupport")}
        </AlertDescription>
      </Alert>
    </div>
  )
}
