"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { AlertCircleIcon, CheckCircle2Icon, PopcornIcon } from "lucide-react"

import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/registry/new-york-v4/ui/alert"

export default function AlertDemo() {
  const { t } = useTranslations()

  return (
    <div className="grid w-full max-w-xl items-start gap-4">
      <Alert>
        <CheckCircle2Icon />
        <AlertTitle>{t("visitor.successYourChangesHaveBeenSaved")}</AlertTitle>
        <AlertDescription>
          {t("visitor.thisIsAnAlertWithIcon")}
        </AlertDescription>
      </Alert>
      <Alert>
        <PopcornIcon />
        <AlertTitle>
          {t("visitor.thisAlertHasATitleAnd")}
        </AlertTitle>
      </Alert>
      <Alert variant="destructive">
        <AlertCircleIcon />
        <AlertTitle>{t("visitor.unableToProcessYourPayment")}</AlertTitle>
        <AlertDescription>
          <p>{t("visitor.pleaseVerifyYourBillingInformationAnd")}</p>
          <ul className="list-inside list-disc text-sm">
            <li>{t("visitor.checkYourCardDetails")}</li>
            <li>{t("visitor.ensureSufficientFunds")}</li>
            <li>{t("visitor.verifyBillingAddress")}</li>
          </ul>
        </AlertDescription>
      </Alert>
    </div>
  )
}
