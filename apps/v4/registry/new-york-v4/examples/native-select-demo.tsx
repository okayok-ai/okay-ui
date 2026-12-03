"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import {
  NativeSelect,
  NativeSelectOption,
} from "@/registry/new-york-v4/ui/native-select"

export default function NativeSelectDemo() {
  const { t } = useTranslations()

  return (
    <NativeSelect>
      <NativeSelectOption value="">{t("examples.nativeSelect.selectStatus")}</NativeSelectOption>
      <NativeSelectOption value="todo">{t("examples.nativeSelect.todo")}</NativeSelectOption>
      <NativeSelectOption value="in-progress">{t("examples.nativeSelect.inProgress")}</NativeSelectOption>
      <NativeSelectOption value="done">{t("common.done")}</NativeSelectOption>
      <NativeSelectOption value="cancelled">{t("examples.nativeSelect.cancelled")}</NativeSelectOption>
    </NativeSelect>
  )
}
