"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import {
  NativeSelect,
  NativeSelectOption,
} from "@/styles/radix-nova/ui/native-select"

export function NativeSelectDisabled() {
  const { t } = useTranslations()

  return (
    <NativeSelect disabled>
      <NativeSelectOption value="">{t("examples.disabled")}</NativeSelectOption>
      <NativeSelectOption value="apple">{t("homeCards.apple")}</NativeSelectOption>
      <NativeSelectOption value="banana">{t("homeCards.banana")}</NativeSelectOption>
      <NativeSelectOption value="blueberry">{t("examples.shared.blueberry")}</NativeSelectOption>
    </NativeSelect>
  )
}
