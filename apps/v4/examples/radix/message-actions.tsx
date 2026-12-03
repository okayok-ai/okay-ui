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
              {t("visitor.theInstallFailureIsComingFrom")}
            </BubbleContent>
          </Bubble>
          <MessageFooter>
            <Button variant="ghost" size="icon" aria-label={t("common.copy")} title={t("common.copy")}>
              <CopyIcon />
            </Button>
            <Button variant="ghost" size="icon" aria-label={t("examples.message.like")} title={t("examples.message.like")}>
              <ThumbsUpIcon />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              aria-label={t("examples.message.dislike")}
              title={t("examples.message.dislike")}
            >
              <ThumbsDownIcon />
            </Button>
          </MessageFooter>
        </MessageContent>
      </Message>
      <Message align="end">
        <MessageContent>
          <Bubble>
            <BubbleContent>{t("examples.message.okayDropMeLink")}</BubbleContent>
          </Bubble>
          <MessageFooter className="gap-2">
            <span className="font-normal text-destructive">{t("examples.message.failedToSend")}</span>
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
