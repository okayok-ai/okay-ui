"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@/styles/radix-nova/ui/toggle-group"

export function ToggleGroupOutline() {
  const { t } = useTranslations()
  return (
    <ToggleGroup variant="outline" type="single" defaultValue="all">
      <ToggleGroupItem value="all" aria-label={t("examples.p8e2d31a3")}>
        All
      </ToggleGroupItem>
      <ToggleGroupItem value="missed" aria-label={t("examples.pf3eaefe5")}>
        Missed
      </ToggleGroupItem>
    </ToggleGroup>
  )
}
