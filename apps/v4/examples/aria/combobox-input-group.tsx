"use client"

import { GlobeIcon } from "lucide-react"

import { useTranslations } from "@/lib/i18n/use-translations"
import {
  Combobox,
  ComboboxCollection,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxInput,
  ComboboxItem,
  ComboboxLabel,
  ComboboxList,
} from "@/styles/aria-nova/ui/combobox"
import { InputGroupAddon } from "@/styles/aria-nova/ui/input-group"

const timezones = [
  {
    value: "Americas",
    labelKey: "examples.tz.americas",
    items: [
      "(GMT-5) New York",
      "(GMT-8) Los Angeles",
      "(GMT-6) Chicago",
      "(GMT-5) Toronto",
      "(GMT-8) Vancouver",
      "(GMT-3) São Paulo",
    ],
  },
  {
    value: "Europe",
    labelKey: "examples.aria.a011",
    items: [
      "(GMT+0) London",
      "(GMT+1) Paris",
      "(GMT+1) Berlin",
      "(GMT+1) Rome",
      "(GMT+1) Madrid",
      "(GMT+1) Amsterdam",
    ],
  },
  {
    value: "Asia/Pacific",
    labelKey: "examples.tz.asiaPacific",
    items: [
      "(GMT+9) Tokyo",
      "(GMT+8) Shanghai",
      "(GMT+8) Singapore",
      "(GMT+4) Dubai",
      "(GMT+11) Sydney",
      "(GMT+9) Seoul",
    ],
  },
] as const

export function ComboxboxInputGroup() {
  const { t } = useTranslations()
  return (
    <Combobox
      allowsEmptyCollection
      aria-label={t("examples.combobox.timezone")}
    >
      <ComboboxInput placeholder={t("examples.shared.selectATimezone")}>
        <InputGroupAddon>
          <GlobeIcon />
        </InputGroupAddon>
      </ComboboxInput>
      <ComboboxContent crossOffset={-28} className="w-60">
        <ComboboxList
          items={timezones}
          renderEmptyState={() => (
            <ComboboxEmpty>
              {t("examples.combobox.noTimezonesFound")}
            </ComboboxEmpty>
          )}
        >
          {(group) => (
            <ComboboxGroup id={group.value}>
              <ComboboxLabel>{t(group.labelKey)}</ComboboxLabel>
              {group.items.map((item) => (
                <ComboboxItem key={item} id={item}>
                  {item}
                </ComboboxItem>
              ))}
            </ComboboxGroup>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  )
}
