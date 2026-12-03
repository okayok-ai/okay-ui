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
import { IconPlaceholder } from "@/app/(create)/components/icon-placeholder"

export function EmptyExploreCatalog() {
  const { t } = useTranslations()

  const copyText = useCopy()

  return (
    <Card>
      <CardContent>
        <Empty className="p-4">
          <EmptyMedia variant="icon">
            <IconPlaceholder
              lucide="AudioLinesIcon"
              tabler="IconPlayerRecordFilled"
              hugeicons="AudioWave01Icon"
              phosphor="RecordIcon"
              remixicon="RiRecordCircleLine"
            />
          </EmptyMedia>
          <EmptyHeader>
            <EmptyTitle>{copyText("Explore Catalog")}</EmptyTitle>
            <EmptyDescription>
              {copyText("Check your ISRC codes, metadata, and visual assets before going live.")} </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button>{copyText("View Catalog")}</Button>
          </EmptyContent>
        </Empty>
      </CardContent>
    </Card>
  )
}
