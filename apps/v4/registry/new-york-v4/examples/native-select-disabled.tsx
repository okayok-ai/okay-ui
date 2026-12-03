"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import {
  NativeSelect,
  NativeSelectOption,
} from "@/registry/new-york-v4/ui/native-select"

export default function NativeSelectDisabled() {
  const { t } = useTranslations()

  return (
    <NativeSelect disabled>
      <NativeSelectOption value="">{t("visitor.selectPriority")}</NativeSelectOption>
      <NativeSelectOption value="low">{t("examples.radio.low")}</NativeSelectOption>
      <NativeSelectOption value="medium">{t("examples.shared.medium")}</NativeSelectOption>
      <NativeSelectOption value="high">{t("examples.radio.high")}</NativeSelectOption>
      <NativeSelectOption value="critical">{t("ui.reportBug.critical")}</NativeSelectOption>
    </NativeSelect>
  )
}
