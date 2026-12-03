"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@/styles/aria-nova/ui/toggle-group"

export function ToggleGroupSizes() {
  const { t } = useTranslations()
  return (
    <div className="flex flex-col gap-4">
      <ToggleGroup size="sm" defaultSelectedKeys={["top"]} variant="outline">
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
      <ToggleGroup defaultSelectedKeys={["top"]} variant="outline">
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
    </div>
  )
}
