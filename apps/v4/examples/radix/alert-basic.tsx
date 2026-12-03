"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { CheckCircle2Icon } from "lucide-react"

import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/styles/radix-nova/ui/alert"

export default function AlertBasic() {
  const { t } = useTranslations()
  return (
    <Alert className="max-w-md">
      <CheckCircle2Icon />
      <AlertTitle>{t("examples.pca2b1f4d")}</AlertTitle>
      <AlertDescription>
        Your profile information has been saved. Changes will be reflected
        immediately.
      </AlertDescription>
    </Alert>
  )
}
