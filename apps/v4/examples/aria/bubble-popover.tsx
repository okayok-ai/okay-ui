"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { InfoIcon } from "lucide-react"

import {
  Bubble,
  BubbleContent,
  BubbleReactions,
} from "@/styles/aria-rhea/ui/bubble"
import { Button } from "@/styles/aria-rhea/ui/button"
import {
  Popover,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/styles/aria-rhea/ui/popover"

export function BubblePopoverDemo() {
  const { t } = useTranslations()
  return (
    <div className="flex w-full max-w-sm flex-col gap-4 py-12">
      <Bubble align="end">
        <BubbleContent>{t("examples.bubble.runTheBuildScript")}</BubbleContent>
      </Bubble>
      <Bubble variant="destructive">
        <BubbleContent>{t("examples.bubble.failedRunCommand")}</BubbleContent>
        <BubbleReactions>
          <PopoverTrigger>
            <Button
              variant="ghost"
              size="icon-xs"
              aria-label={t("examples.bubble.showErrorDetails")}
              className="aria-expanded:text-destructive"
            >
              <InfoIcon />
            </Button>
            <Popover>
              <PopoverHeader>
                <PopoverTitle className="text-sm">
                  {t("visitor.commandFailedWithExitCode1")}
                </PopoverTitle>
                <PopoverDescription className="text-sm">
                  ENOENT: no such file or directory, open pnpm-lock.yaml
                </PopoverDescription>
              </PopoverHeader>
            </Popover>
          </PopoverTrigger>
        </BubbleReactions>
      </Bubble>
    </div>
  )
}
