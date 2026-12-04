"use client"

import { useTranslations } from "@/lib/i18n/use-translations"

import * as React from "react"

import { Bubble, BubbleContent } from "@/styles/aria-rhea/ui/bubble"
import { Button } from "@/styles/aria-rhea/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/styles/aria-rhea/ui/card"
import { Message, MessageContent } from "@/styles/aria-rhea/ui/message"
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
  useMessageScroller,
} from "@/styles/aria-rhea/ui/message-scroller"
import { Tabs, TabsList, TabsTrigger } from "@/styles/aria-rhea/ui/tabs"

const messageDefs = [
  {
    id: "open-1",
    role: "user",
    textKey: "examples.messageScroller.openFirstUser",
  },
  {
    id: "open-2",
    role: "assistant",
    textKey: "examples.messageScroller.openAssistantMetrics",
  },
  {
    id: "open-3",
    role: "user",
    textKey: "examples.messageScroller.openLastUser",
  },
  {
    id: "open-4",
    role: "assistant",
    textKey: "examples.messageScroller.openAssistantFollowUp",
  },
] satisfies Array<{
  id: string
  role: "user" | "assistant"
  textKey: string
}>

export function MessageScrollerOpeningPosition() {
  const { locale, t } = useTranslations()
  const positions = React.useMemo(
    () => [
      {
        value: "start" as const,
        label: t("examples.messageScroller.positionStart"),
      },
      {
        value: "end" as const,
        label: t("examples.messageScroller.positionEnd"),
      },
      {
        value: "last-anchor" as const,
        label: t("examples.messageScroller.positionLastAnchor"),
      },
    ],
    [locale, t]
  )
  const [positionKey, setPositionKey] = React.useState(0)
  const [position, setPosition] = React.useState<
    "start" | "end" | "last-anchor"
  >("last-anchor")

  return (
    <div className="relative flex flex-col gap-4">
      <Card className="mx-auto h-140 w-full max-w-sm gap-0">
        <CardHeader className="gap-1 border-b">
          <CardTitle>{t("examples.messageScroller.openingPosition")}</CardTitle>
          <CardDescription>
            {t("visitor.chooseWhereASavedTranscriptOpens")}
          </CardDescription>
        </CardHeader>
        <CardContent className="flex-1 overflow-hidden p-0">
          <MessageScrollerProvider>
            <OpeningPositionScroller
              position={position}
              positionKey={positionKey}
            />
          </MessageScrollerProvider>
        </CardContent>
        <CardFooter className="flex items-center justify-center border-t">
          <Tabs
            selectedKey={position}
            onSelectionChange={(value) => {
              if (
                value === "start" ||
                value === "end" ||
                value === "last-anchor"
              ) {
                setPosition(value)
                setPositionKey((key) => key + 1)
              }
            }}
            className="w-full"
          >
            <TabsList className="w-full">
              {positions.map((option) => (
                <TabsTrigger key={option.value} id={option.value}>
                  {option.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </CardFooter>
      </Card>
      <div className="mx-auto max-w-sm px-0.5 text-center text-xs text-muted-foreground">
        {t("visitor.toggleTheDefaultscrollpositionToSeeWhere")}
      </div>
    </div>
  )
}

function OpeningPositionScroller({
  position,
  positionKey,
}: {
  position: "start" | "end" | "last-anchor"
  positionKey: number
}) {
  const { t } = useTranslations()
  const { scrollToEnd, scrollToMessage, scrollToStart } = useMessageScroller()

  React.useLayoutEffect(() => {
    const frame = requestAnimationFrame(() => {
      if (position === "start") {
        scrollToStart({ behavior: "auto" })
        return
      }

      if (position === "end") {
        scrollToEnd({ behavior: "auto" })
        return
      }

      scrollToMessage("open-3", {
        align: "start",
        behavior: "auto",
        scrollMargin: 64,
      })
    })

    return () => {
      cancelAnimationFrame(frame)
    }
  }, [position, positionKey, scrollToEnd, scrollToMessage, scrollToStart])

  return (
    <MessageScroller>
      <MessageScrollerViewport>
        <MessageScrollerContent className="p-(--card-spacing)">
          {messageDefs.map((message) => {
            const isUserMessage = message.role === "user"
            const messageText = t(message.textKey)

            return (
              <MessageScrollerItem
                key={message.id}
                messageId={message.id}
                scrollAnchor={isUserMessage}
              >
                <Message align={isUserMessage ? "end" : "start"}>
                  <MessageContent>
                    <Bubble variant={isUserMessage ? "muted" : "ghost"}>
                      <BubbleContent className="space-y-2">
                        {messageText
                          .split(/\n\s*\n/)
                          .map((paragraph) => paragraph.trim())
                          .filter(Boolean)
                          .map((paragraph, index) => (
                            <p key={index} className="whitespace-pre-wrap">
                              {paragraph}
                            </p>
                          ))}
                      </BubbleContent>
                    </Bubble>
                  </MessageContent>
                </Message>
              </MessageScrollerItem>
            )
          })}
        </MessageScrollerContent>
      </MessageScrollerViewport>
      <MessageScrollerButton />
    </MessageScroller>
  )
}
