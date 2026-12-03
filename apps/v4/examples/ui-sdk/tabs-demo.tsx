"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/styles/ui-sdk-nova/ui/tabs"

export function TabsDemo() {
  const { t } = useTranslations()
  return (
    <Tabs defaultValue="overview" className="w-[400px]">
      <TabsList>
        <TabsTrigger value="overview">{t("examples.overview")}</TabsTrigger>
        <TabsTrigger value="analytics">{t("examples.analytics")}</TabsTrigger>
        <TabsTrigger value="reports">{t("examples.reports")}</TabsTrigger>
        <TabsTrigger value="settings">{t("examples.settings")}</TabsTrigger>
      </TabsList>
      <TabsContent value="overview">
        <div className="flex flex-col gap-4 rounded-xl bg-card py-4 text-sm text-card-foreground ring-1 ring-foreground/10">
          <div className="flex flex-col gap-1 px-4">
            <div className="text-base font-medium">{t("examples.overview")}</div>
            <div className="text-muted-foreground">
              View your key metrics and recent project activity. Track progress
              across all your active projects.
            </div>
          </div>
          <div className="px-4 text-muted-foreground">
            You have 12 active projects and 3 pending tasks.
          </div>
        </div>
      </TabsContent>
      <TabsContent value="analytics">
        <div className="flex flex-col gap-4 rounded-xl bg-card py-4 text-sm text-card-foreground ring-1 ring-foreground/10">
          <div className="flex flex-col gap-1 px-4">
            <div className="text-base font-medium">{t("examples.analytics")}</div>
            <div className="text-muted-foreground">
              Track performance and user engagement metrics. Monitor trends and
              identify growth opportunities.
            </div>
          </div>
          <div className="px-4 text-muted-foreground">
            Page views are up 25% compared to last month.
          </div>
        </div>
      </TabsContent>
      <TabsContent value="reports">
        <div className="flex flex-col gap-4 rounded-xl bg-card py-4 text-sm text-card-foreground ring-1 ring-foreground/10">
          <div className="flex flex-col gap-1 px-4">
            <div className="text-base font-medium">{t("examples.reports")}</div>
            <div className="text-muted-foreground">
              Generate and download your detailed reports. Export data in
              multiple formats for analysis.
            </div>
          </div>
          <div className="px-4 text-muted-foreground">
            You have 5 reports ready and available to export.
          </div>
        </div>
      </TabsContent>
      <TabsContent value="settings">
        <div className="flex flex-col gap-4 rounded-xl bg-card py-4 text-sm text-card-foreground ring-1 ring-foreground/10">
          <div className="flex flex-col gap-1 px-4">
            <div className="text-base font-medium">{t("examples.settings")}</div>
            <div className="text-muted-foreground">
              Manage your account preferences and options. Customize your
              experience to fit your needs.
            </div>
          </div>
          <div className="px-4 text-muted-foreground">
            Configure notifications, security, and themes.
          </div>
        </div>
      </TabsContent>
    </Tabs>
  )
}
