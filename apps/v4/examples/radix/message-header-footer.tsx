"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Bubble, BubbleContent } from "@/styles/radix-rhea/ui/bubble"
import {
  Message,
  MessageContent,
  MessageFooter,
  MessageHeader,
} from "@/styles/radix-rhea/ui/message"

export function MessageHeaderFooterDemo() {
  const { t } = useTranslations()
  return (
    <div className="flex w-full max-w-sm flex-col gap-8 py-12">
      <Message>
        <MessageContent>
          <MessageHeader>Olivia</MessageHeader>
          <Bubble variant="muted">
            <BubbleContent>{t("examples.message.alreadyCheckedTheLogs")}</BubbleContent>
          </Bubble>
        </MessageContent>
      </Message>
      <Message align="end">
        <MessageContent>
          <Bubble>
            <BubbleContent>
              {t("visitor.sendTheReportToTheTeam")}
            </BubbleContent>
          </Bubble>
          <MessageFooter>
            <div>
              {t("visitor.read")} <span className="font-normal">{t("examples.message.yesterday")}</span>
            </div>
          </MessageFooter>
        </MessageContent>
      </Message>
    </div>
  )
}
