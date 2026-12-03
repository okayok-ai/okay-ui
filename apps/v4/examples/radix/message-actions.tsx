"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import {
  CopyIcon,
  RefreshCcwIcon,
  ThumbsDownIcon,
  ThumbsUpIcon,
} from "lucide-react"

import { Bubble, BubbleContent } from "@/styles/radix-rhea/ui/bubble"
import { Button } from "@/styles/radix-rhea/ui/button"
import {
  Message,
  MessageContent,
  MessageFooter,
} from "@/styles/radix-rhea/ui/message"

export function MessageActionsDemo() {
  const { t } = useTranslations()
  return (
    <div className="flex w-full max-w-sm flex-col gap-8 py-12">
      <Message>
        <MessageContent>
          <Bubble variant="muted">
            <BubbleContent>
              The install failure is coming from the workspace package.
            </BubbleContent>
          </Bubble>
          <MessageFooter>
            <Button variant="ghost" size="icon" aria-label={t("common.copy")} title={t("common.copy")}>
              <CopyIcon />
            </Button>
            <Button variant="ghost" size="icon" aria-label={t("examples.pc7e02c95")} title={t("examples.pc7e02c95")}>
              <ThumbsUpIcon />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              aria-label={t("examples.pefc98477")}
              title={t("examples.pefc98477")}
            >
              <ThumbsDownIcon />
            </Button>
          </MessageFooter>
        </MessageContent>
      </Message>
      <Message align="end">
        <MessageContent>
          <Bubble>
            <BubbleContent>{t("examples.pdf2d6c43")}</BubbleContent>
          </Bubble>
          <MessageFooter className="gap-2">
            <span className="font-normal text-destructive">{t("examples.pcb4ce177")}</span>
            <Button
              variant="ghost"
              size="icon-xs"
              title={t("examples.retry")}
              aria-label={t("examples.retry")}
            >
              <RefreshCcwIcon />
            </Button>
          </MessageFooter>
        </MessageContent>
      </Message>
    </div>
  )
}
