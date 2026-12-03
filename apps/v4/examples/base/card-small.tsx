"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { ChevronRightIcon } from "lucide-react"

import { Button } from "@/styles/base-nova/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/styles/base-nova/ui/card"

export function CardSmall() {
  const { t } = useTranslations()
  const featureName = "Scheduled reports"

  return (
    <Card size="sm" className="mx-auto w-full max-w-xs">
      <CardHeader>
        <CardTitle>{featureName}</CardTitle>
        <CardDescription>
          {t("visitor.weeklySnapshotsNoMoreManualExports")}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="grid gap-2 py-2 text-sm">
          <li className="flex gap-2">
            <ChevronRightIcon className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
            <span>{t("examples.card.chooseScheduleDailyWeekly")}</span>
          </li>
          <li className="flex gap-2">
            <ChevronRightIcon className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
            <span>{t("examples.card.sendChannelsSpecificTeammates")}</span>
          </li>
          <li className="flex gap-2">
            <ChevronRightIcon className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
            <span>{t("examples.card.includeChartsTablesKey")}</span>
          </li>
        </ul>
      </CardContent>
      <CardFooter className="flex-col gap-2">
        <Button size="sm" className="w-full">
          {t("visitor.setUpScheduledReports")}
        </Button>
        <Button variant="outline" size="sm" className="w-full">
          {t("visitor.seeWhatSNew")}
        </Button>
      </CardFooter>
    </Card>
  )
}
