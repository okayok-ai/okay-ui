"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/styles/aria-nova/ui/combobox"

const frameworks = [
  "Next.js",
  "SvelteKit",
  "Nuxt.js",
  "Remix",
  "Astro",
] as const

export function ComboboxWithClear() {
  const { t } = useTranslations()

  return (
    <Combobox
      defaultValue={frameworks[0]}
      allowsEmptyCollection
      aria-label={t("examples.combobox.framework")}
    >
      <ComboboxInput placeholder={t("examples.combobox.selectAFramework")} showClear />
      <ComboboxContent>
        <ComboboxList
          renderEmptyState={() => (
            <ComboboxEmpty>{t("create.noItems")}</ComboboxEmpty>
          )}
        >
          {frameworks.map((item) => (
            <ComboboxItem key={item} id={item}>
              {item}
            </ComboboxItem>
          ))}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  )
}
