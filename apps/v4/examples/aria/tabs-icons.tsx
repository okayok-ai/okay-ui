"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { AppWindowIcon, CodeIcon } from "lucide-react"

import { Tabs, TabsList, TabsTrigger } from "@/styles/aria-nova/ui/tabs"

export function TabsIcons() {
  const { t } = useTranslations()

  return (
    <Tabs defaultSelectedKey="preview">
      <TabsList>
        <TabsTrigger id="preview">
          <AppWindowIcon />
          {t("examples.preview")}</TabsTrigger>
        <TabsTrigger id="code">
          <CodeIcon />
          {t("examples.code")}</TabsTrigger>
      </TabsList>
    </Tabs>
  )
}
