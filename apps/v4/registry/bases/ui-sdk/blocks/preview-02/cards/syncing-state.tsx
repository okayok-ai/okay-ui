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
  EmptyMedia,
  EmptyTitle,
} from "@/registry/bases/ui-sdk/ui/empty"
import { Spinner } from "@/registry/bases/ui-sdk/ui/spinner"

export function SyncingState() {
  const { t } = useTranslations()

  const copyText = useCopy()

  return (
    <Card>
      <CardContent className="p-0">
        <Empty className="p-4">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <Spinner />
            </EmptyMedia>
            <EmptyTitle>{copyText("Syncing your accounts")}</EmptyTitle>
            <EmptyDescription>
              {copyText("We're pulling in your latest transactions. This usually takes a few seconds.")} </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button variant="outline">{copyText("Cancel")}</Button>
          </EmptyContent>
        </Empty>
      </CardContent>
    </Card>
  )
}
