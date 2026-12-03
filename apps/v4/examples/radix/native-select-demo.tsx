"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import {
  NativeSelect,
  NativeSelectOption,
} from "@/styles/radix-nova/ui/native-select"

export default function NativeSelectDemo() {
  const { t } = useTranslations()

  return (
    <NativeSelect>
      <NativeSelectOption value="">{t("examples.p03320176")}</NativeSelectOption>
      <NativeSelectOption value="todo">{t("examples.pfdebf667")}</NativeSelectOption>
      <NativeSelectOption value="in-progress">{t("examples.pf61eadaf")}</NativeSelectOption>
      <NativeSelectOption value="done">{t("examples.done")}</NativeSelectOption>
      <NativeSelectOption value="cancelled">{t("examples.pa1bf92ef")}</NativeSelectOption>
    </NativeSelect>
  )
}
