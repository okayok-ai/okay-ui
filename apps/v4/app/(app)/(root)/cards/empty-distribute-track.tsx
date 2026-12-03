"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Add01Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"

import { Button } from "@/styles/base-rhea/ui/button"
import { Card, CardContent } from "@/styles/base-rhea/ui/card"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/styles/base-rhea/ui/empty"

export function EmptyDistributeTrack() {
  const { t } = useTranslations()
  return (
    <Card>
      <CardContent>
        <Empty className="p-4">
          <EmptyMedia variant="icon">
            <HugeiconsIcon icon={Add01Icon} strokeWidth={2} />
          </EmptyMedia>
          <EmptyHeader>
            <EmptyTitle>{t("homeCards.distributeTrack")}</EmptyTitle>
<EmptyDescription>
              {t("homeCards.distributeDescription")}
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button>{t("homeCards.createRelease")}</Button>
          </EmptyContent>
        </Empty>
      </CardContent>
    </Card>
  )
}
