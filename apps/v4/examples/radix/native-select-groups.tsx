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
      <NativeSelectOption value="">
        {t("examples.nativeSelect.selectDepartment")}
      </NativeSelectOption>
      <NativeSelectOptGroup label={t("examples.field.engineering")}>
        <NativeSelectOption value="frontend">
          {t("examples.nativeSelect.frontend")}
        </NativeSelectOption>
        <NativeSelectOption value="backend">
          {t("examples.nativeSelect.backend")}
        </NativeSelectOption>
        <NativeSelectOption value="devops">
          {t("examples.nativeSelect.devOps")}
        </NativeSelectOption>
      </NativeSelectOptGroup>
      <NativeSelectOptGroup label={t("examples.field.sales")}>
        <NativeSelectOption value="sales-rep">
          {t("examples.nativeSelect.salesRep")}
        </NativeSelectOption>
        <NativeSelectOption value="account-manager">
          {t("examples.nativeSelect.accountManager")}
        </NativeSelectOption>
        <NativeSelectOption value="sales-director">
          {t("examples.nativeSelect.salesDirector")}
        </NativeSelectOption>
      </NativeSelectOptGroup>
      <NativeSelectOptGroup label={t("examples.field.operations")}>
        <NativeSelectOption value="support">
          {t("examples.field.customerSupport")}
        </NativeSelectOption>
        <NativeSelectOption value="product-manager">
          {t("examples.nativeSelect.productManager")}
        </NativeSelectOption>
        <NativeSelectOption value="ops-manager">
          {t("examples.nativeSelect.operationsManager")}
        </NativeSelectOption>
      </NativeSelectOptGroup>
    </NativeSelect>
  )
}
