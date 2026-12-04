"use client"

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
  ComboboxSeparator,
} from "@/styles/aria-nova/ui/combobox"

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

export function ComboboxWithGroupsAndSeparator() {
  const { t } = useTranslations()
  return (
    <Combobox
      allowsEmptyCollection
      aria-label={t("examples.combobox.timezone")}
    >
      <ComboboxInput placeholder={t("examples.shared.selectATimezone")} />
      <ComboboxContent>
        <ComboboxList
          renderEmptyState={() => (
            <ComboboxEmpty>
              {t("examples.combobox.noTimezonesFound")}
            </ComboboxEmpty>
          )}
        >
          {timezones.map((group, index) => (
            <ComboboxGroup key={group.value} id={group.value}>
              <ComboboxLabel>{t(group.labelKey)}</ComboboxLabel>
              {group.items.map((item) => (
                <ComboboxItem key={item} id={item}>
                  {item}
                </ComboboxItem>
              ))}
              {index < timezones.length - 1 && <ComboboxSeparator />}
            </ComboboxGroup>
          ))}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  )
}
