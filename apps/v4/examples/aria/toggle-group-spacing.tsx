"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@/styles/aria-nova/ui/toggle-group"

export function ToggleGroupSpacing() {
  const { t } = useTranslations()
  return (
    <ToggleGroup
      size="sm"
      defaultSelectedKeys={["top"]}
      variant="outline"
      spacing={2}
    >
      <ToggleGroupItem id="top" aria-label={t("examples.p5b171ef2")}>
        Top
      </ToggleGroupItem>
      <ToggleGroupItem id="bottom" aria-label={t("examples.pdebc2ab3")}>
        Bottom
      </ToggleGroupItem>
      <ToggleGroupItem id="left" aria-label={t("examples.pac4b9210")}>
        Left
      </ToggleGroupItem>
      <ToggleGroupItem id="right" aria-label={t("examples.p457bfde0")}>
        Right
      </ToggleGroupItem>
    </ToggleGroup>
  )
}
