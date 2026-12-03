"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import {
  NativeSelect,
  NativeSelectOption,
} from "@/styles/radix-nova/ui/native-select"

export function NativeSelectInvalid() {
  const { t } = useTranslations()
  return (
    <NativeSelect aria-invalid="true">
      <NativeSelectOption value="">{t("examples.nativeSelect.errorState")}</NativeSelectOption>
      <NativeSelectOption value="apple">{t("homeCards.apple")}</NativeSelectOption>
      <NativeSelectOption value="banana">{t("homeCards.banana")}</NativeSelectOption>
      <NativeSelectOption value="blueberry">{t("examples.shared.blueberry")}</NativeSelectOption>
    </NativeSelect>
  )
}
