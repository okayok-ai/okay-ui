"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@/styles/radix-nova/ui/toggle-group"

export function ToggleGroupSizes() {
  const { t } = useTranslations()
  return (
    <div className="flex flex-col gap-4">
      <ToggleGroup type="single" size="sm" defaultValue="top" variant="outline">
        <ToggleGroupItem value="top" aria-label={t("examples.p5b171ef2")}>
          Top
        </ToggleGroupItem>
        <ToggleGroupItem value="bottom" aria-label={t("examples.pdebc2ab3")}>
          Bottom
        </ToggleGroupItem>
        <ToggleGroupItem value="left" aria-label={t("examples.pac4b9210")}>
          Left
        </ToggleGroupItem>
        <ToggleGroupItem value="right" aria-label={t("examples.p457bfde0")}>
          Right
        </ToggleGroupItem>
      </ToggleGroup>
      <ToggleGroup type="single" defaultValue="top" variant="outline">
        <ToggleGroupItem value="top" aria-label={t("examples.p5b171ef2")}>
          Top
        </ToggleGroupItem>
        <ToggleGroupItem value="bottom" aria-label={t("examples.pdebc2ab3")}>
          Bottom
        </ToggleGroupItem>
        <ToggleGroupItem value="left" aria-label={t("examples.pac4b9210")}>
          Left
        </ToggleGroupItem>
        <ToggleGroupItem value="right" aria-label={t("examples.p457bfde0")}>
          Right
        </ToggleGroupItem>
      </ToggleGroup>
    </div>
  )
}
