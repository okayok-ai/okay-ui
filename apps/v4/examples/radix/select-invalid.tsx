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
      <FieldLabel>{t("examples.select.fruit")}</FieldLabel>
      <Select>
        <SelectTrigger aria-invalid>
          <SelectValue placeholder={t("examples.select.aFruit")} />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectItem value="apple">{t("homeCards.apple")}</SelectItem>
            <SelectItem value="banana">{t("homeCards.banana")}</SelectItem>
            <SelectItem value="blueberry">{t("examples.shared.blueberry")}</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
      <FieldError>{t("examples.select.aFruit2")}</FieldError>
    </Field>
  )
}
