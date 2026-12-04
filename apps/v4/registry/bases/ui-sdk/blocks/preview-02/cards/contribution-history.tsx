"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { withChartLabels } from "@/lib/i18n/chart-labels"


import { useCopy } from "@/lib/i18n/use-copy"
import { Bar, BarChart, XAxis } from "recharts"

import { Badge } from "@/registry/bases/ui-sdk/ui/badge"
import { Button } from "@/registry/bases/ui-sdk/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/registry/bases/ui-sdk/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/registry/bases/ui-sdk/ui/chart"
import {
  Item,
  ItemContent,
  ItemDescription,
} from "@/registry/bases/ui-sdk/ui/item"
import { useDesignSystemSearchParams } from "@/app/(app)/create/lib/search-params"

const chartData = [
  { month: "Dec", amount: 800 },
  { month: "Jan", amount: 1100 },
  { month: "Feb", amount: 900 },
  { month: "Mar", amount: 1300 },
  { month: "Apr", amount: 750 },
  { month: "May", amount: 1400 },
]

const chartConfig = {
  amount: {
    label: "Contribution",
    color: "var(--chart-2)",
  },
} satisfies ChartConfig

export function ContributionHistory() {
  const { t } = useTranslations()

  const copyText = useCopy()

  const [params] = useDesignSystemSearchParams()
  const isRounded = !["lyra", "sera"].includes(params.style)

  return (
    <Card>
      <CardHeader>
        <CardTitle>{copyText("Contribution History")}</CardTitle>
        <CardDescription>{copyText("Last 6 months of activity")}</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={withChartLabels(chartConfig, t)} className="h-[200px] w-full">
          <BarChart
            accessibilityLayer
            data={chartData}
            margin={{ left: 0, right: 0, top: 8, bottom: 0 }}
          >
            <XAxis
              dataKey="month"
              tickLine={false}
              tickMargin={8}
              axisLine={false}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel className="min-w-40" />}
            />
            <Bar
              dataKey="amount"
              fill="var(--color-amount)"
              radius={isRounded ? [6, 6, 0, 0] : 0}
              maxBarSize={40}
            />
          </BarChart>
        </ChartContainer>
      </CardContent>
      <CardContent>
        <div className="grid w-full grid-cols-1 gap-3 md:grid-cols-2">
          <Item variant="muted" className="flex-col items-stretch">
            <ItemContent className="gap-1">
              <ItemDescription className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
                {copyText("Upcoming")} </ItemDescription>
              <span className="cn-font-heading text-lg font-semibold">
                May 25, 2024
              </span>
              <span className="text-sm text-muted-foreground">
                {copyText("$1,000 scheduled")} </span>
            </ItemContent>
          </Item>
          <Item variant="muted" className="flex-col items-stretch">
            <ItemContent className="gap-1">
              <ItemDescription className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
                {copyText("Auto-Save Plan")} </ItemDescription>
              <span className="cn-font-heading text-lg font-semibold">
                {copyText("Accelerated")} </span>
              <span className="text-sm text-muted-foreground">
                {copyText("Recurring weekly")} </span>
            </ItemContent>
          </Item>
        </div>
      </CardContent>
      <CardFooter>
        <Button className="w-full">{copyText("View Full Report")}</Button>
      </CardFooter>
    </Card>
  )
}
