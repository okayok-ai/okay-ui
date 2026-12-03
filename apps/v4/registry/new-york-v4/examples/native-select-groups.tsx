"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import {
  NativeSelect,
  NativeSelectOptGroup,
  NativeSelectOption,
} from "@/registry/new-york-v4/ui/native-select"

export default function NativeSelectGroups() {
  const { t } = useTranslations()

  return (
    <NativeSelect>
      <NativeSelectOption value="">{t("examples.nativeSelect.selectDepartment")}</NativeSelectOption>
      <NativeSelectOptGroup label="Engineering">
        <NativeSelectOption value="frontend">{t("examples.nativeSelect.frontend")}</NativeSelectOption>
        <NativeSelectOption value="backend">{t("examples.nativeSelect.backend")}</NativeSelectOption>
        <NativeSelectOption value="devops">{t("examples.nativeSelect.devOps")}</NativeSelectOption>
      </NativeSelectOptGroup>
      <NativeSelectOptGroup label="Sales">
        <NativeSelectOption value="sales-rep">{t("examples.nativeSelect.salesRep")}</NativeSelectOption>
        <NativeSelectOption value="account-manager">
          Account Manager
        </NativeSelectOption>
        <NativeSelectOption value="sales-director">
          Sales Director
        </NativeSelectOption>
      </NativeSelectOptGroup>
      <NativeSelectOptGroup label="Operations">
        <NativeSelectOption value="support">
          {t("examples.field.customerSupport")}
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
