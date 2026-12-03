"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Tabs, TabsList, TabsTrigger } from "@/styles/aria-nova/ui/tabs"

export function TabsVertical() {
  const { t } = useTranslations()

  return (
    <Tabs defaultSelectedKey="account" orientation="vertical">
      <TabsList>
        <TabsTrigger id="account">{t("examples.account")}</TabsTrigger>
        <TabsTrigger id="password">{t("examples.password")}</TabsTrigger>
        <TabsTrigger id="notifications">{t("examples.notifications")}</TabsTrigger>
      </TabsList>
    </Tabs>
  )
}
