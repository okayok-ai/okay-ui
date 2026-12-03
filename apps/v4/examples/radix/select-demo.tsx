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
        <SelectValue placeholder={t("examples.select.aFruit")} />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>{t("examples.select.fruits")}</SelectLabel>
          <SelectItem value="apple">{t("homeCards.apple")}</SelectItem>
          <SelectItem value="banana">{t("homeCards.banana")}</SelectItem>
          <SelectItem value="blueberry">{t("examples.shared.blueberry")}</SelectItem>
          <SelectItem value="grapes">{t("examples.select.grapes")}</SelectItem>
          <SelectItem value="pineapple">{t("examples.select.pineapple")}</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}
