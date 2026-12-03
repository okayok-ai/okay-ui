"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@/styles/aria-nova/ui/toggle-group"

export function ToggleGroupOutline() {
  const { t } = useTranslations()
  return (
    <ToggleGroup variant="outline" defaultSelectedKeys={["all"]}>
      <ToggleGroupItem id="all" aria-label={t("examples.toggleGroup.toggleAll")}>
        {t("visitor.all")}
      </ToggleGroupItem>
      <ToggleGroupItem id="missed" aria-label={t("examples.toggleGroup.toggleMissed")}>
        {t("visitor.missed")}
      </ToggleGroupItem>
    </ToggleGroup>
  )
}
