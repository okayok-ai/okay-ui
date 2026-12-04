"use client"

import { fillMessage } from "@/lib/i18n/messages"
import { useTranslations } from "@/lib/i18n/use-translations"
import { MessageAnimated } from "@/components/message-animated"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/styles/radix-rhea/ui/card"
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerProvider,
  MessageScrollerViewport,
  useMessageScrollerScrollable,
} from "@/styles/radix-rhea/ui/message-scroller"

const messages = Array.from({ length: 12 }, (_, index) => ({
  id: `scrollable-${index + 1}`,
  index,
  role: index % 2 === 0 ? "user" : "assistant",
})) satisfies Array<{
  id: string
  index: number
  role: "user" | "assistant"
}>

export function MessageScrollerScrollable() {
  const { t } = useTranslations()
  return (
    <div className="mx-auto flex w-full max-w-sm flex-col gap-4">
      <Card className="h-140 w-full gap-0 overflow-hidden">
        <CardHeader className="gap-1 border-b">
          <CardTitle>{t("examples.messageScroller.scrollStatus")}</CardTitle>
          <CardDescription>
            {t("visitor.whereTheReaderCanGoScroll")}
          </CardDescription>
        </CardHeader>
        <MessageScrollerProvider defaultScrollPosition="start">
          <CardContent className="flex-1 overflow-hidden p-0">
            <MessageScroller>
              <MessageScrollerViewport>
                <MessageScrollerContent className="gap-4 p-(--card-spacing)">
                  <Transcript />
                </MessageScrollerContent>
              </MessageScrollerViewport>
              <MessageScrollerButton />
            </MessageScroller>
          </CardContent>
          <ScrollStateFooter />
        </MessageScrollerProvider>
      </Card>
      <div className="px-0.5 text-center text-xs text-muted-foreground">
        {t("visitor.scrollTheTranscriptToSeeThe")}
      </div>
    </div>
  )
}

function Transcript() {
  const { t } = useTranslations()

  return messages.map((message) => (
    <MessageAnimated
      key={message.id}
      message={{
        id: message.id,
        role: message.role,
        text: fillMessage(
          t(
            message.role === "user"
              ? "examples.messageScroller.reviewScrollCheckpoint"
              : "examples.messageScroller.checkpointSynced"
          ),
          { count: message.index + 1 }
        ),
      }}
      scrollAnchor={message.role === "user"}
      userVariant="muted"
      assistantVariant="ghost"
    />
  ))
}

function ScrollStateFooter() {
  const { t } = useTranslations()
  const { start, end } = useMessageScrollerScrollable()

  const status = getScrollStatus({ start, end }, t)

  return (
    <CardFooter className="justify-center border-t text-center text-sm text-muted-foreground">
      {status}
    </CardFooter>
  )
}

function getScrollStatus(
  { start, end }: { start: boolean; end: boolean },
  t: (key: string) => string
) {
  if (start && end) {
    return t("examples.scroller.bothWays")
  }

  if (end) {
    return t("examples.scroller.onlyDown")
  }

  if (start) {
    return t("examples.scroller.onlyUp")
  }

  return t("examples.scroller.allFit")
}
