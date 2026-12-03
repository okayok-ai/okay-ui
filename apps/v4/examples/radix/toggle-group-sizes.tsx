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
        <ToggleGroupItem value="top" aria-label={t("examples.toggleGroup.toggleTop")}>
          {t("examples.dropdownMenu.top")}
        </ToggleGroupItem>
        <ToggleGroupItem value="bottom" aria-label={t("examples.toggleGroup.toggleBottom")}>
          {t("examples.dropdownMenu.bottom")}
        </ToggleGroupItem>
        <ToggleGroupItem value="left" aria-label={t("examples.toggleGroup.toggleLeft")}>
          {t("visitor.left")}
        </ToggleGroupItem>
        <ToggleGroupItem value="right" aria-label={t("examples.toggleGroup.toggleRight")}>
          {t("examples.dropdownMenu.right")}
        </ToggleGroupItem>
      </ToggleGroup>
      <ToggleGroup type="single" defaultValue="top" variant="outline">
        <ToggleGroupItem value="top" aria-label={t("examples.toggleGroup.toggleTop")}>
          {t("examples.dropdownMenu.top")}
        </ToggleGroupItem>
        <ToggleGroupItem value="bottom" aria-label={t("examples.toggleGroup.toggleBottom")}>
          {t("examples.dropdownMenu.bottom")}
        </ToggleGroupItem>
        <ToggleGroupItem value="left" aria-label={t("examples.toggleGroup.toggleLeft")}>
          {t("visitor.left")}
        </ToggleGroupItem>
        <ToggleGroupItem value="right" aria-label={t("examples.toggleGroup.toggleRight")}>
          {t("examples.dropdownMenu.right")}
        </ToggleGroupItem>
      </ToggleGroup>
    </div>
  )
}
