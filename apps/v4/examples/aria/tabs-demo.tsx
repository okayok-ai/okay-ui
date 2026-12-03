"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/styles/aria-nova/ui/card"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/styles/aria-nova/ui/tabs"

export function TabsDemo() {
  const { t } = useTranslations()

  return (
    <Tabs defaultSelectedKey="overview" className="w-[400px]">
      <TabsList>
        <TabsTrigger id="overview">{t("examples.overview")}</TabsTrigger>
        <TabsTrigger id="analytics">{t("examples.analytics")}</TabsTrigger>
        <TabsTrigger id="reports">{t("examples.reports")}</TabsTrigger>
        <TabsTrigger id="settings">{t("examples.settings")}</TabsTrigger>
      </TabsList>
      <TabsContent id="overview">
        <Card>
          <CardHeader>
            <CardTitle>{t("examples.overview")}</CardTitle>
            <CardDescription>
              {t("visitor.viewYourKeyMetricsAndRecent")}
            </CardDescription>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            {t("visitor.youHave12ActiveProjectsAnd")}
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent id="analytics">
        <Card>
          <CardHeader>
            <CardTitle>{t("examples.analytics")}</CardTitle>
            <CardDescription>
              {t("visitor.trackPerformanceAndUserEngagementMetrics")}
            </CardDescription>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            {t("visitor.pageViewsAreUp25Compared")}
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent id="reports">
        <Card>
          <CardHeader>
            <CardTitle>{t("examples.reports")}</CardTitle>
            <CardDescription>
              {t("visitor.generateAndDownloadYourDetailedReports")}
            </CardDescription>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            {t("visitor.youHave5ReportsReadyAnd")}
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent id="settings">
        <Card>
          <CardHeader>
            <CardTitle>{t("examples.settings")}</CardTitle>
            <CardDescription>
              {t("visitor.manageYourAccountPreferencesAndOptions")}
            </CardDescription>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            {t("visitor.configureNotificationsSecurityAndThemes")}
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  )
}
