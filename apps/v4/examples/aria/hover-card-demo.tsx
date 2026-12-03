"use client"

import { useTranslations } from "@/lib/i18n/use-translations"

import { Button } from "@/styles/aria-nova/ui/button"
import { HoverCard, HoverCardTrigger } from "@/styles/aria-nova/ui/hover-card"

export default function HoverCardDemo() {
  const { t } = useTranslations()
  return (
    <HoverCardTrigger delay={10} closeDelay={100}>
      <Button variant="link">{t("examples.hoverCard.hoverHere")}</Button>
      <HoverCard className="flex w-64 flex-col gap-0.5">
        <div className="font-semibold">@nextjs</div>
        <div>{t("examples.hoverCard.reactFrameworkCreatedMaintained")}</div>
        <div className="mt-1 text-xs text-muted-foreground">
          Joined December 2021
        </div>
      </HoverCard>
    </HoverCardTrigger>
  )
}
