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
      <ToggleGroupItem id="top" aria-label={t("examples.toggleGroup.toggleTop")}>
        {t("examples.dropdownMenu.top")}
      </ToggleGroupItem>
      <ToggleGroupItem id="bottom" aria-label={t("examples.toggleGroup.toggleBottom")}>
        {t("examples.dropdownMenu.bottom")}
      </ToggleGroupItem>
      <ToggleGroupItem id="left" aria-label={t("examples.toggleGroup.toggleLeft")}>
        {t("visitor.left")}
      </ToggleGroupItem>
      <ToggleGroupItem id="right" aria-label={t("examples.toggleGroup.toggleRight")}>
        {t("examples.dropdownMenu.right")}
      </ToggleGroupItem>
    </ToggleGroup>
  )
}
