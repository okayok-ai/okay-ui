"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { CheckIcon } from "lucide-react"

import {
  Bubble,
  BubbleContent,
  BubbleReactions,
} from "@/styles/aria-rhea/ui/bubble"
import { Button } from "@/styles/aria-rhea/ui/button"
import { Tooltip, TooltipTrigger } from "@/styles/aria-rhea/ui/tooltip"

export function BubbleTooltipDemo() {
  const { t } = useTranslations()
  return (
    <div className="flex w-full max-w-sm flex-col gap-4 py-12">
      <Bubble variant="secondary">
        <BubbleContent>{t("examples.bubble.removeTheStaleRoute")}</BubbleContent>
      </Bubble>
      <Bubble align="end">
        <BubbleContent>{t("examples.bubble.yesRemovedRegistry")}</BubbleContent>
        <BubbleReactions>
          <TooltipTrigger>
            <Button variant="ghost" size="icon-xs">
              <CheckIcon />
            </Button>
            <Tooltip>{t("examples.bubble.readJan52026")}</Tooltip>
          </TooltipTrigger>
        </BubbleReactions>
      </Bubble>
    </div>
  )
}
