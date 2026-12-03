"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@/styles/radix-nova/ui/select"

export function SelectGroups() {
  const { t } = useTranslations()
  return (
    <Select>
      <SelectTrigger className="w-full max-w-48">
        <SelectValue placeholder={t("examples.p5fc7c535")} />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>{t("examples.pcb05f92a")}</SelectLabel>
          <SelectItem value="apple">{t("examples.p476432a3")}</SelectItem>
          <SelectItem value="banana">{t("examples.pfc6fae10")}</SelectItem>
          <SelectItem value="blueberry">{t("examples.pcf4c8275")}</SelectItem>
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectLabel>{t("examples.p2a4dba76")}</SelectLabel>
          <SelectItem value="carrot">{t("examples.p617fec0e")}</SelectItem>
          <SelectItem value="broccoli">{t("examples.p6b23b661")}</SelectItem>
          <SelectItem value="spinach">{t("examples.p4f5cdfd6")}</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}
