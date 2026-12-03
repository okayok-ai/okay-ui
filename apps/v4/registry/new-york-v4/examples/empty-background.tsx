"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { IconBell } from "@tabler/icons-react"
import { RefreshCcwIcon } from "lucide-react"

import { Button } from "@/registry/new-york-v4/ui/button"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/registry/new-york-v4/ui/empty"

export default function EmptyMuted() {
  const { t } = useTranslations()

  return (
    <Empty className="h-full bg-gradient-to-b from-muted/50 from-30% to-background">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <IconBell />
        </EmptyMedia>
        <EmptyTitle>{t("examples.empty.noNotifications")}</EmptyTitle>
        <EmptyDescription>
          {t("visitor.youReAllCaughtUpNew")}
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button variant="outline" size="sm">
          <RefreshCcwIcon />
          {t("examples.refresh")}
        </Button>
      </EmptyContent>
    </Empty>
  )
}
