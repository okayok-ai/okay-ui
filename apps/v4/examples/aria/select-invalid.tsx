"use client"

import { useCopy } from "@/lib/i18n/use-copy"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Field, FieldError, FieldLabel } from "@/styles/aria-nova/ui/field"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/styles/aria-nova/ui/select"

const items = [
  { label: "Apple", value: "apple" },
  { label: "Banana", value: "banana" },
  { label: "Blueberry", value: "blueberry" },
]

export function SelectInvalid() {
  const { t } = useTranslations()
  const copyText = useCopy()
  return (
    <Field data-invalid className="w-full max-w-48">
      <FieldLabel>{t("examples.select.fruit")}</FieldLabel>
      <Select placeholder={t("examples.select.aFruit")} isInvalid>
        <SelectTrigger>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            {items.map((item) => (
              <SelectItem key={item.value} id={item.value}>
                {copyText(item.label)}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
      <FieldError>{t("examples.select.aFruit2")}</FieldError>
    </Field>
  )
}
