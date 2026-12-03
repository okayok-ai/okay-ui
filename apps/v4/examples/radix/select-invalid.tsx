"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Field, FieldError, FieldLabel } from "@/styles/radix-nova/ui/field"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/styles/radix-nova/ui/select"

export function SelectInvalid() {
  const { t } = useTranslations()
  return (
    <Field data-invalid className="w-full max-w-48">
      <FieldLabel>{t("examples.p62ee7744")}</FieldLabel>
      <Select>
        <SelectTrigger aria-invalid>
          <SelectValue placeholder={t("examples.p5fc7c535")} />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectItem value="apple">{t("examples.p476432a3")}</SelectItem>
            <SelectItem value="banana">{t("examples.pfc6fae10")}</SelectItem>
            <SelectItem value="blueberry">{t("examples.pcf4c8275")}</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
      <FieldError>{t("examples.p640ad85c")}</FieldError>
    </Field>
  )
}
