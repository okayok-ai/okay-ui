"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Tabs, TabsList, TabsTrigger } from "@/styles/aria-nova/ui/tabs"

export function TabsLine() {
  const { t } = useTranslations()

  return (
    <Tabs defaultSelectedKey="overview">
      <TabsList variant="line">
        <TabsTrigger id="overview">{t("examples.overview")}</TabsTrigger>
        <TabsTrigger id="analytics">{t("examples.analytics")}</TabsTrigger>
        <TabsTrigger id="reports">{t("examples.reports")}</TabsTrigger>
      </TabsList>
    </Tabs>
  )
}
