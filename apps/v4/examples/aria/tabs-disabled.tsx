"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Tabs, TabsList, TabsTrigger } from "@/styles/aria-nova/ui/tabs"

export function TabsDisabled() {
  const { t } = useTranslations()

  return (
    <Tabs defaultSelectedKey="home">
      <TabsList>
        <TabsTrigger id="home">{t("examples.home")}</TabsTrigger>
        <TabsTrigger id="settings" isDisabled>
          {t("examples.disabled")}</TabsTrigger>
      </TabsList>
    </Tabs>
  )
}
