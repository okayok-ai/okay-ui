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
        <SelectValue placeholder={t("examples.select.aFruit")} />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>{t("examples.select.fruits")}</SelectLabel>
          <SelectItem value="apple">{t("homeCards.apple")}</SelectItem>
          <SelectItem value="banana">{t("homeCards.banana")}</SelectItem>
          <SelectItem value="blueberry">{t("examples.shared.blueberry")}</SelectItem>
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectLabel>{t("examples.select.vegetables")}</SelectLabel>
          <SelectItem value="carrot">{t("examples.select.carrot")}</SelectItem>
          <SelectItem value="broccoli">{t("examples.select.broccoli")}</SelectItem>
          <SelectItem value="spinach">{t("examples.select.spinach")}</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}
