"use client"

import { useTranslations } from "@/lib/i18n/use-translations"


import { useCopy } from "@/lib/i18n/use-copy"
import { Button } from "@/registry/bases/ui-sdk/ui/button"
import { Card, CardContent } from "@/registry/bases/ui-sdk/ui/card"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/registry/bases/ui-sdk/ui/empty"

export function AnomalyAlert() {
  const { t } = useTranslations()

  const copyText = useCopy()

  return (
    <Card>
      <CardContent>
        <Empty className="h-48">
          <EmptyHeader>
            <EmptyTitle>{copyText("Get alerted for anomalies")}</EmptyTitle>
            <EmptyDescription>
              {copyText("Automatically monitor your projects for anomalies and get notified.")} </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button>{copyText("Upgrade to Observability Plus")}</Button>
          </EmptyContent>
        </Empty>
      </CardContent>
    </Card>
  )
}
