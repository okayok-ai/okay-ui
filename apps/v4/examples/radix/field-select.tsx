"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import {
  Field,
  FieldDescription,
  FieldLabel,
} from "@/styles/radix-nova/ui/field"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/styles/radix-nova/ui/select"

export default function FieldSelect() {
  const { t } = useTranslations()
  return (
    <Field className="w-full max-w-xs">
      <FieldLabel>{t("examples.pdb40106a")}</FieldLabel>
      <Select>
        <SelectTrigger>
          <SelectValue placeholder={t("examples.pf47b9d17")} />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectItem value="engineering">{t("examples.p4143d048")}</SelectItem>
            <SelectItem value="design">{t("examples.p59b03536")}</SelectItem>
            <SelectItem value="marketing">{t("examples.pe0c534a0")}</SelectItem>
            <SelectItem value="sales">{t("examples.pd0edfb6e")}</SelectItem>
            <SelectItem value="support">{t("examples.p83151dbe")}</SelectItem>
            <SelectItem value="hr">{t("examples.p9b864cbc")}</SelectItem>
            <SelectItem value="finance">{t("examples.p1b48d3f0")}</SelectItem>
            <SelectItem value="operations">{t("examples.pa1fdaa6b")}</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
      <FieldDescription>
        Select your department or area of work.
      </FieldDescription>
    </Field>
  )
}
