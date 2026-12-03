"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/styles/radix-nova/ui/select"

export function SelectDemo() {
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
          <SelectItem value="grapes">{t("examples.p0de47448")}</SelectItem>
          <SelectItem value="pineapple">{t("examples.p347aecd5")}</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}
