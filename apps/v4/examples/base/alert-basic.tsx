"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { CheckCircle2Icon } from "lucide-react"

import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/styles/base-nova/ui/alert"

export default function AlertBasic() {
  const { t } = useTranslations()
  return (
    <Alert className="max-w-md">
      <CheckCircle2Icon />
      <AlertTitle>{t("examples.alert.accountUpdatedSuccessfully")}</AlertTitle>
      <AlertDescription>
        {t("visitor.yourProfileInformationHasBeenSaved")}
      </AlertDescription>
    </Alert>
  )
}
