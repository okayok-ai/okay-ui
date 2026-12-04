"use client"

import * as React from "react"
import { useChat } from "@ai-sdk/react"

import { createChat, getMessageText } from "@/lib/ai"
import { useCopy } from "@/lib/i18n/use-copy"
import { useTranslations } from "@/lib/i18n/use-translations"
import {
  getReasoningLevelLabel,
  PartReasoning,
} from "@/registry/bases/radix/blocks/preview-03/components/part-reasoning"
import { PartText } from "@/registry/bases/radix/blocks/preview-03/components/part-text"
import { PromptInput } from "@/registry/bases/radix/blocks/preview-03/components/prompt-input"
import { Example } from "@/registry/bases/radix/components/example"
import { Button } from "@/registry/bases/radix/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/registry/bases/radix/ui/card"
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
import { IconPlaceholder } from "@/app/(app)/create/components/icon-placeholder"

function createReasoningChat(t: (key: string) => string) {
  return createChat()
    .user(t("chatPreview.reason.ask"))
    .sleep(1000)
    .assistant(({ writer }) => {
      writer.reasoning(t("chatPreview.reason.r1"))
      writer.sleep(600)
      writer.reasoning(t("chatPreview.reason.r2"))
      writer.sleep(600)
      writer.reasoning(t("chatPreview.reason.r3"))
      writer.text(t("chatPreview.reason.answer1"))
    })
    .user(t("chatPreview.reason.ask2"))
    .sleep(1000)
    .assistant(({ writer }) => {
      writer.reasoning(t("chatPreview.reason.r4"))
      writer.text(t("chatPreview.reason.answer2"))
    })
}

export function ReasoningChat() {
  const { locale, t } = useTranslations()
  const copyText = useCopy()
  const script = React.useMemo(() => {
    const chat = createReasoningChat(t)
    return {
      chat,
      initialMessages: chat.get(0),
      transport: chat.transport(),
    }
  }, [t])

  const { status, messages, sendMessage, setMessages } = useChat({
    id: locale,
    messages: script.initialMessages,
    transport: script.transport,
  })
  const nextMessage = script.chat.next(messages)
  const isBusy = status === "submitted" || status === "streaming"

  const onSubmit = (input: string) => {
    if (!input.trim()) {
      return
    }

    if (
      nextMessage &&
      (input === getMessageText(nextMessage) ||
        input === copyText(getMessageText(nextMessage)))
    ) {
      void sendMessage(nextMessage)
      return
    }

    void sendMessage({ text: input })
  }

  return (
    <Example
      title={copyText("Reasoning")}
      className="bg-transparent p-0"
      containerClassName="flex-1"
    >
      <Card className="max-h-140 min-h-0 flex-1">
        <CardHeader>
          <CardTitle>{copyText("Reasoning trace")}</CardTitle>
          <CardDescription>
            {copyText(
              "Layered reasoning traces across multiple assistant turns."
            )}{" "}
          </CardDescription>
          <CardAction>
            <Button
              variant="outline"
              size="icon"
              aria-label={copyText("Start over")}
              onClick={() => setMessages(script.initialMessages)}
            >
              <IconPlaceholder
                lucide="PlusIcon"
                tabler="IconPlus"
                hugeicons="PlusSignIcon"
                phosphor="PlusIcon"
                remixicon="RiAddLine"
              />
            </Button>
          </CardAction>
        </CardHeader>
        <CardContent className="flex-1 overflow-hidden p-0">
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
                        data-role={message.role}
                      >
                        <MessageContent
                          className={
                            message.role === "user"
                              ? "flex-col items-end gap-2"
                              : "flex-col items-start gap-2"
                          }
                        >
                          {message.parts.map((part, index) => {
                            const reasoningIndex =
                              part.type === "reasoning"
                                ? message.parts
                                    .slice(0, index)
                                    .filter(
                                      (currentPart) =>
                                        currentPart.type === "reasoning"
                                    ).length
                                : 0

                            return (
                              <React.Fragment key={`${message.id}-${index}`}>
                                {part.type === "text" ? (
                                  <PartText
                                    part={part}
                                    variant={
                                      message.role === "user"
                                        ? "bubble"
                                        : "default"
                                    }
                                  />
                                ) : part.type === "reasoning" ? (
                                  <PartReasoning
                                    part={part}
                                    label={copyText(
                                      getReasoningLevelLabel(reasoningIndex)
                                    )}
                                  />
                                ) : null}
                              </React.Fragment>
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
                        <MarkerContent>{copyText("Thinking...")}</MarkerContent>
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
          <PromptInput
            onSubmit={onSubmit}
            status={status}
            defaultValue={
              isBusy
                ? ""
                : nextMessage
                  ? copyText(getMessageText(nextMessage))
                  : ""
            }
          />
        </CardFooter>
      </Card>
    </Example>
  )
}
