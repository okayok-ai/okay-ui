"use client"

import * as React from "react"
import { useChat } from "@ai-sdk/react"

import { createChat, getMessageText } from "@/lib/ai"
import { useCopy } from "@/lib/i18n/use-copy"
import { useTranslations } from "@/lib/i18n/use-translations"
import { Example } from "@/registry/bases/base/components/example"
import { PartText } from "@/registry/bases/radix/blocks/preview-03/components/part-text"
import { PromptInput } from "@/registry/bases/radix/blocks/preview-03/components/prompt-input"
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

function createSimpleChat(t: (key: string) => string) {
  return createChat()
    .user(t("chatPreview.simple.haiku"))
    .sleep(3000)
    .assistant(t("chatPreview.simple.haikuReply"))
    .user(t("chatPreview.simple.real"))
    .sleep(3000)
    .assistant(t("chatPreview.simple.preview"))
    .user(t("chatPreview.simple.spinner"))
    .sleep(3000)
    .assistant(t("chatPreview.simple.spinnerReply"))
    .user(t("chatPreview.simple.surprised"))
    .sleep(3000)
    .assistant(t("chatPreview.simple.surprisedReply"))
}

export function SimpleChat() {
  const { locale, t } = useTranslations()
  const copyText = useCopy()
  const script = React.useMemo(() => {
    const chat = createSimpleChat(t)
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
    const message = input ? { text: input } : (nextMessage ?? undefined)
    if (!message) {
      return
    }

    void sendMessage(message)
  }

  return (
    <Example
      title={copyText("Simple Chat")}
      className="bg-transparent p-0"
      containerClassName="flex-1"
    >
      <Card className="max-h-140 min-h-0 flex-1">
        <CardHeader>
          <CardTitle>{copyText("What can I help you with today?")}</CardTitle>
          <CardDescription>
            {copyText("A simple chat example.")}
          </CardDescription>
          <CardAction>
            <Button
              variant="outline"
              size="icon"
              onClick={() => setMessages([])}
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
                  {messages.map((message) => {
                    return (
                      <MessageScrollerItem
                        key={message.id}
                        messageId={message.id}
                        scrollAnchor={message.role === "user"}
                      >
                        <Message
                          align={message.role === "user" ? "end" : "start"}
                          data-role={message.role}
                        >
                          <MessageContent>
                            {message.parts.map((part, index) => (
                              <React.Fragment key={`${message.id}-${index}`}>
                                {part.type === "text" ? (
                                  <PartText part={part} role={message.role} />
                                ) : null}
                              </React.Fragment>
                            ))}
                          </MessageContent>
                        </Message>
                      </MessageScrollerItem>
                    )
                  })}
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
