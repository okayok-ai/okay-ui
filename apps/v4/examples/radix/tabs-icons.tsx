"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { AppWindowIcon, CodeIcon } from "lucide-react"

import { Tabs, TabsList, TabsTrigger } from "@/styles/radix-nova/ui/tabs"

export function TabsIcons() {
  const { t } = useTranslations()

  return (
    <Tabs defaultValue="preview">
      <TabsList>
        <TabsTrigger value="preview">
          <AppWindowIcon />
          {t("examples.preview")}</TabsTrigger>
        <TabsTrigger value="code">
          <CodeIcon />
          {t("examples.code")}</TabsTrigger>
      </TabsList>
    </Tabs>
  )
}
