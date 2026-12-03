"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import {
  Progress,
  ProgressLabel,
  ProgressValue,
} from "@/styles/aria-nova/ui/progress"

export function ProgressWithLabel() {
  const { t } = useTranslations()
  return (
    <Progress value={56} className="w-full max-w-sm">
      <ProgressLabel>{t("examples.progress.uploadProgress")}</ProgressLabel>
      <ProgressValue />
    </Progress>
  )
}
