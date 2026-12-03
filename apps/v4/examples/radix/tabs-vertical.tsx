"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Tabs, TabsList, TabsTrigger } from "@/styles/radix-nova/ui/tabs"

export function TabsVertical() {
  const { t } = useTranslations()

  return (
    <Tabs defaultValue="account" orientation="vertical">
      <TabsList>
        <TabsTrigger value="account">{t("examples.account")}</TabsTrigger>
        <TabsTrigger value="password">{t("examples.password")}</TabsTrigger>
        <TabsTrigger value="notifications">{t("examples.notifications")}</TabsTrigger>
      </TabsList>
    </Tabs>
  )
}
