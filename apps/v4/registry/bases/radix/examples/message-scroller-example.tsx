"use client"

import * as React from "react"
import { useChat } from "@ai-sdk/react"

import { createChat, getMessageText } from "@/lib/ai"
import { fillMessage } from "@/lib/i18n/messages"
import { useTranslations } from "@/lib/i18n/use-translations"
import {
  Example,
  ExampleWrapper,
} from "@/registry/bases/radix/components/example"
import { Bubble, BubbleContent } from "@/registry/bases/radix/ui/bubble"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/registry/bases/radix/ui/card"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupTextarea,
} from "@/registry/bases/radix/ui/input-group"
import {
  Marker,
  MarkerContent,
  MarkerIcon,
} from "@/registry/bases/radix/ui/marker"
import { Message, MessageContent } from "@/registry/bases/radix/ui/message"
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@/registry/bases/radix/ui/message-scroller"
import { Spinner } from "@/registry/bases/radix/ui/spinner"
import { IconPlaceholder } from "@/app/(create)/components/icon-placeholder"

export default function MessageScrollerExample() {
  const { t } = useTranslations()
  return (
    <ExampleWrapper>
      <MessageScrollerDemo />
    </ExampleWrapper>
  )
}

function createScrollerChat(t: (key: string) => string) {
  const chat = createChat()
    .user(t("examples.messageScroller.hello"))
    .sleep(2000)
    .assistant(t("examples.messageScroller.hey"))
    .user(t("examples.messageScroller.askBreakdown"))
    .sleep(2000)
    .assistant(t("examples.messageScroller.layout"))
    .user(t("examples.messageScroller.spacingQuestion"))
    .sleep(2000)
    .assistant(t("examples.messageScroller.spacingAnswer"))
    .user(t("examples.messageScroller.thanks"))
    .sleep(1000)
    .assistant(t("examples.messageScroller.happyToHelp"))

  return {
    chat,
    initialMessages: chat.get(0),
    transport: chat.transport({ delayMs: 10 }),
  }
}

/** 把聊天状态值显示成当前语言。 */
function scrollerStatus(status: string, t: (key: string) => string) {
  if (status === "ready") return t("examples.messageScroller.statusReady")
  if (status === "submitted")
    return t("examples.messageScroller.statusSubmitted")
  if (status === "streaming")
    return t("examples.messageScroller.statusStreaming")
  if (status === "error") return t("examples.messageScroller.statusError")
  return status
}

function MessageScrollerDemo() {
  const { locale, t } = useTranslations()
  const script = React.useMemo(() => createScrollerChat(t), [t])
  const { messages, sendMessage, status, stop } = useChat({
    id: locale,
    messages: script.initialMessages,
    transport: script.transport,
  })
  const nextMessage = script.chat.next(messages)
  const isBusy = status === "submitted" || status === "streaming"

  function handleFormSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!nextMessage || isBusy) {
      return
    }

    void sendMessage(nextMessage)
  }

  return (
    <Example title={t("typeset.item.chat")} containerClassName="self-start">
      <Card className="h-140">
        <CardHeader>
          <CardTitle>{t("examples.helpToday")}</CardTitle>
          <CardDescription>
            {fillMessage(t("examples.messageScroller.status"), {
              status: scrollerStatus(status, t),
            })}
          </CardDescription>
        </CardHeader>
        <CardContent className="min-h-0 flex-1 overflow-hidden p-0">
          <MessageScrollerProvider>
            <MessageScroller>
              <MessageScrollerViewport>
                <MessageScrollerContent className="p-(--card-spacing)">
                  {messages.map((message) => (
                    <MessageScrollerItem
                      key={message.id}
                      messageId={message.id}
                      scrollAnchor={message.role === "user"}
                    >
                      <Message
                        align={message.role === "user" ? "end" : "start"}
                      >
                        <MessageContent>
                          {message.parts.map((part, index) => {
                            if (part.type !== "text") {
                              return null
                            }

                            return (
                              <Bubble
                                key={`${message.id}-${index}`}
                                variant={
                                  message.role === "user" ? "default" : "muted"
                                }
                              >
                                <BubbleContent className="whitespace-pre-wrap">
                                  {part.text}
                                </BubbleContent>
                              </Bubble>
                            )
                          })}
                        </MessageContent>
                      </Message>
                    </MessageScrollerItem>
                  ))}
                  {status === "submitted" ? (
                    <MessageScrollerItem scrollAnchor={false}>
                      <Marker role="status">
                        <MarkerIcon>
                          <Spinner />
                        </MarkerIcon>
                        <MarkerContent>{t("examples.thinking")}</MarkerContent>
                      </Marker>
                    </MessageScrollerItem>
                  ) : null}
                </MessageScrollerContent>
              </MessageScrollerViewport>
              <MessageScrollerButton />
            </MessageScroller>
          </MessageScrollerProvider>
        </CardContent>
        <CardFooter>
          <form onSubmit={handleFormSubmit} className="w-full" id="chat-form">
            <InputGroup>
              <InputGroupTextarea
                placeholder={t("ui.preview.askMeAnything")}
                className="h-10 min-h-10 overflow-y-auto"
                value={
                  isBusy ? "" : nextMessage ? getMessageText(nextMessage) : ""
                }
                readOnly
              />
              <InputGroupAddon align="block-end" className="p-2">
                <InputGroupButton
                  variant="default"
                  size="icon-sm"
                  type="submit"
                  disabled={!nextMessage || isBusy}
                  className="ml-auto data-[hidden=true]:hidden"
                  data-hidden={isBusy}
                >
                  <IconPlaceholder
                    lucide="ArrowUpIcon"
                    tabler="IconArrowUp"
                    hugeicons="ArrowUp02Icon"
                    phosphor="ArrowUpIcon"
                    remixicon="RiArrowUpLine"
                  />
                  <span className="sr-only">{t("examples.send")}</span>
                </InputGroupButton>
                <InputGroupButton
                  size="icon-sm"
                  type="button"
                  data-hidden={!isBusy}
                  className="ml-auto data-[hidden=true]:hidden"
                  onClick={() => stop()}
                >
                  <IconPlaceholder
                    lucide="StopCircleIcon"
                    tabler="IconPlayerStop"
                    hugeicons="StopCircleIcon"
                    phosphor="StopCircleIcon"
                    remixicon="RiStopCircleLine"
                  />
                  <span className="sr-only">{t("ui.stop")}</span>
                </InputGroupButton>
              </InputGroupAddon>
            </InputGroup>
          </form>
        </CardFooter>
      </Card>
    </Example>
  )
}
