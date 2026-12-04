"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import {
  Field,
  FieldDescription,
  FieldLabel,
} from "@/styles/aria-nova/ui/field"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/styles/aria-nova/ui/select"

export default function FieldSelect() {
  const { t } = useTranslations()
  const items = [
    { label: t("examples.field.engineering"), value: "engineering" },
    { label: t("examples.field.design"), value: "design" },
    { label: t("examples.field.marketing"), value: "marketing" },
    { label: t("examples.field.sales"), value: "sales" },
    { label: t("examples.field.customerSupport"), value: "support" },
    { label: t("examples.field.humanResources"), value: "hr" },
    { label: t("examples.field.finance"), value: "finance" },
    { label: t("examples.field.operations"), value: "operations" },
  ]
  return (
    <Field className="w-full max-w-xs">
      <FieldLabel>{t("examples.field.department")}</FieldLabel>
      <Select placeholder={t("examples.field.chooseDepartment")}>
        <SelectTrigger>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            {items.map((item) => (
              <SelectItem key={item.value} id={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
      <FieldDescription>
        {t("visitor.selectYourDepartmentOrAreaOf")}
      </FieldDescription>
    </Field>
  )
}
