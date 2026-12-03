"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import {
  Field,
  FieldDescription,
  FieldLabel,
} from "@/registry/new-york-v4/ui/field"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/registry/new-york-v4/ui/select"

export default function FieldSelect() {
  const { t } = useTranslations()

  return (
    <div className="w-full max-w-md">
      <Field>
        <FieldLabel>{t("examples.field.department")}</FieldLabel>
        <Select>
          <SelectTrigger>
            <SelectValue placeholder="Choose department" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="engineering">{t("examples.field.engineering")}</SelectItem>
            <SelectItem value="design">{t("examples.field.design")}</SelectItem>
            <SelectItem value="marketing">{t("examples.field.marketing")}</SelectItem>
            <SelectItem value="sales">{t("examples.field.sales")}</SelectItem>
            <SelectItem value="support">{t("examples.field.customerSupport")}</SelectItem>
            <SelectItem value="hr">{t("examples.field.humanResources")}</SelectItem>
            <SelectItem value="finance">{t("examples.field.finance")}</SelectItem>
            <SelectItem value="operations">{t("examples.field.operations")}</SelectItem>
          </SelectContent>
        </Select>
        <FieldDescription>
          {t("visitor.selectYourDepartmentOrAreaOf")}
        </FieldDescription>
      </Field>
    </div>
  )
}
