"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import {
  NativeSelect,
  NativeSelectOptGroup,
  NativeSelectOption,
} from "@/styles/radix-nova/ui/native-select"

export default function NativeSelectGroups() {
  const { t } = useTranslations()
  return (
    <NativeSelect>
      <NativeSelectOption value="">{t("examples.pa8e8d328")}</NativeSelectOption>
      <NativeSelectOptGroup label="Engineering">
        <NativeSelectOption value="frontend">{t("examples.p152d1cf2")}</NativeSelectOption>
        <NativeSelectOption value="backend">{t("examples.pe758ca64")}</NativeSelectOption>
        <NativeSelectOption value="devops">{t("examples.p7f3f11f5")}</NativeSelectOption>
      </NativeSelectOptGroup>
      <NativeSelectOptGroup label="Sales">
        <NativeSelectOption value="sales-rep">{t("examples.pe02f51d4")}</NativeSelectOption>
        <NativeSelectOption value="account-manager">
          Account Manager
        </NativeSelectOption>
        <NativeSelectOption value="sales-director">
          Sales Director
        </NativeSelectOption>
      </NativeSelectOptGroup>
      <NativeSelectOptGroup label="Operations">
        <NativeSelectOption value="support">
          Customer Support
        </NativeSelectOption>
        <NativeSelectOption value="product-manager">
          Product Manager
        </NativeSelectOption>
        <NativeSelectOption value="ops-manager">
          Operations Manager
        </NativeSelectOption>
      </NativeSelectOptGroup>
    </NativeSelect>
  )
}
