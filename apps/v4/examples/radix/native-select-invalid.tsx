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
      <NativeSelectOption value="">{t("examples.p1444a586")}</NativeSelectOption>
      <NativeSelectOption value="apple">{t("examples.p476432a3")}</NativeSelectOption>
      <NativeSelectOption value="banana">{t("examples.pfc6fae10")}</NativeSelectOption>
      <NativeSelectOption value="blueberry">{t("examples.pcf4c8275")}</NativeSelectOption>
    </NativeSelect>
  )
}
