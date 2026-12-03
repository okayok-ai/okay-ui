"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Tabs, TabsList, TabsTrigger } from "@/styles/radix-nova/ui/tabs"

export function TabsLine() {
  const { t } = useTranslations()

  return (
    <Tabs defaultValue="overview">
      <TabsList variant="line">
        <TabsTrigger value="overview">{t("examples.overview")}</TabsTrigger>
        <TabsTrigger value="analytics">{t("examples.analytics")}</TabsTrigger>
        <TabsTrigger value="reports">{t("examples.reports")}</TabsTrigger>
      </TabsList>
    </Tabs>
  )
}
