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
              {t("visitor.viewYourKeyMetricsAndRecent")}
            </div>
          </div>
          <div className="px-4 text-muted-foreground">
            {t("visitor.youHave12ActiveProjectsAnd")}
          </div>
        </div>
      </TabsContent>
      <TabsContent value="analytics">
        <div className="flex flex-col gap-4 rounded-xl bg-card py-4 text-sm text-card-foreground ring-1 ring-foreground/10">
          <div className="flex flex-col gap-1 px-4">
            <div className="text-base font-medium">{t("examples.analytics")}</div>
            <div className="text-muted-foreground">
              {t("visitor.trackPerformanceAndUserEngagementMetrics")}
            </div>
          </div>
          <div className="px-4 text-muted-foreground">
            {t("visitor.pageViewsAreUp25Compared")}
          </div>
        </div>
      </TabsContent>
      <TabsContent value="reports">
        <div className="flex flex-col gap-4 rounded-xl bg-card py-4 text-sm text-card-foreground ring-1 ring-foreground/10">
          <div className="flex flex-col gap-1 px-4">
            <div className="text-base font-medium">{t("examples.reports")}</div>
            <div className="text-muted-foreground">
              {t("visitor.generateAndDownloadYourDetailedReports")}
            </div>
          </div>
          <div className="px-4 text-muted-foreground">
            {t("visitor.youHave5ReportsReadyAnd")}
          </div>
        </div>
      </TabsContent>
      <TabsContent value="settings">
        <div className="flex flex-col gap-4 rounded-xl bg-card py-4 text-sm text-card-foreground ring-1 ring-foreground/10">
          <div className="flex flex-col gap-1 px-4">
            <div className="text-base font-medium">{t("examples.settings")}</div>
            <div className="text-muted-foreground">
              {t("visitor.manageYourAccountPreferencesAndOptions")}
            </div>
          </div>
          <div className="px-4 text-muted-foreground">
            {t("visitor.configureNotificationsSecurityAndThemes")}
          </div>
        </div>
      </TabsContent>
    </Tabs>
  )
}
