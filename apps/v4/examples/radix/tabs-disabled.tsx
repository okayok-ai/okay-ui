"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Tabs, TabsList, TabsTrigger } from "@/styles/radix-nova/ui/tabs"

export function TabsDisabled() {
  const { t } = useTranslations()

  return (
    <Tabs defaultValue="home">
      <TabsList>
        <TabsTrigger value="home">{t("examples.home")}</TabsTrigger>
        <TabsTrigger value="settings" disabled>
          {t("examples.disabled")}</TabsTrigger>
      </TabsList>
    </Tabs>
  )
}
