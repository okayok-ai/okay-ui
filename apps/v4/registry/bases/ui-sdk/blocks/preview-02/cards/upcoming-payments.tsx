"use client"

import { useTranslations } from "@/lib/i18n/use-translations"


import { useCopy } from "@/lib/i18n/use-copy"
import * as React from "react"
import { type CalendarValue } from "@ui-sdk/react/calendar"
import { todayDate } from "@ui-sdk/react/date"

import { Badge } from "@/registry/bases/ui-sdk/ui/badge"
import { Calendar } from "@/registry/bases/ui-sdk/ui/calendar"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/registry/bases/ui-sdk/ui/card"
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "@/registry/bases/ui-sdk/ui/item"

export function UpcomingPayments() {
  const { t } = useTranslations()

  const copyText = useCopy()

  const [date, setDate] = React.useState<CalendarValue>(todayDate())

  return (
    <Card>
      <CardHeader>
        <CardTitle>{copyText("Upcoming Payments")}</CardTitle>
        <CardDescription>
          {copyText("Select a date to view scheduled payments.")} </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <Item variant="outline" className="justify-center">
          <Calendar
            value={date}
            onValueChange={setDate}
            className="w-full [--cell-size:--spacing(8)] md:[--cell-size:--spacing(10)] style-sera:md:[--cell-size:--spacing(9)]"
          />
        </Item>
        <ItemGroup className="w-full">
          <Item variant="muted">
            <ItemContent>
              <ItemTitle>{copyText("Netflix Subscription")}</ItemTitle>
              <ItemDescription>Apr 15, 2024</ItemDescription>
            </ItemContent>
            <Badge variant="secondary">$19.99</Badge>
          </Item>
          <Item variant="muted">
            <ItemContent>
              <ItemTitle>{copyText("Rent Payment")}</ItemTitle>
              <ItemDescription>Apr 1, 2024</ItemDescription>
            </ItemContent>
            <Badge variant="secondary">$2,400.00</Badge>
          </Item>
          <Item variant="muted">
            <ItemContent>
              <ItemTitle>{copyText("Auto Insurance")}</ItemTitle>
              <ItemDescription>Apr 22, 2024</ItemDescription>
            </ItemContent>
            <Badge variant="secondary">$186.00</Badge>
          </Item>
        </ItemGroup>
      </CardContent>
    </Card>
  )
}
