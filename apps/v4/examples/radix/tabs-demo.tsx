"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/styles/radix-nova/ui/card"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/styles/radix-nova/ui/tabs"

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
      <TabsContent value="analytics">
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
      <TabsContent value="reports">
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
      <TabsContent value="settings">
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
