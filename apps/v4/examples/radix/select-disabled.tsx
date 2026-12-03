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
        <SelectValue placeholder={t("examples.select.aFruit")} />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectItem value="apple">{t("homeCards.apple")}</SelectItem>
          <SelectItem value="banana">{t("homeCards.banana")}</SelectItem>
          <SelectItem value="blueberry">{t("examples.shared.blueberry")}</SelectItem>
          <SelectItem value="grapes" disabled>
            {t("examples.select.grapes")}
          </SelectItem>
          <SelectItem value="pineapple">{t("examples.select.pineapple")}</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}
