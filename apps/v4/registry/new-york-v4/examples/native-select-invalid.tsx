"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import {
  NativeSelect,
  NativeSelectOption,
} from "@/registry/new-york-v4/ui/native-select"

export default function NativeSelectInvalid() {
  const { t } = useTranslations()

  return (
    <NativeSelect aria-invalid="true">
      <NativeSelectOption value="">{t("visitor.selectRole")}</NativeSelectOption>
      <NativeSelectOption value="admin">{t("ui.inviteTeam.admin")}</NativeSelectOption>
      <NativeSelectOption value="editor">{t("ui.inviteTeam.editor")}</NativeSelectOption>
      <NativeSelectOption value="viewer">{t("ui.inviteTeam.viewer")}</NativeSelectOption>
      <NativeSelectOption value="guest">{t("visitor.guest")}</NativeSelectOption>
    </NativeSelect>
  )
}
