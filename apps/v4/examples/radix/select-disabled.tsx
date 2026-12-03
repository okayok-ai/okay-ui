"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/styles/radix-nova/ui/select"

export function SelectDisabled() {
  const { t } = useTranslations()
  return (
    <Select disabled>
      <SelectTrigger className="w-full max-w-48">
        <SelectValue placeholder={t("examples.p5fc7c535")} />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectItem value="apple">{t("examples.p476432a3")}</SelectItem>
          <SelectItem value="banana">{t("examples.pfc6fae10")}</SelectItem>
          <SelectItem value="blueberry">{t("examples.pcf4c8275")}</SelectItem>
          <SelectItem value="grapes" disabled>
            Grapes
          </SelectItem>
          <SelectItem value="pineapple">{t("examples.p347aecd5")}</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}
