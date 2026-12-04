"use client"

import * as React from "react"
import { useMemo } from "react"
import { useChat } from "@ai-sdk/react"

import {
  createCheckpointDemoChat,
  demoCopyForLocale,
  getMessageText,
  type CheckpointDemoMessage,
} from "@/lib/ai"
import { fillMessage } from "@/lib/i18n/messages"
import { useCopy } from "@/lib/i18n/use-copy"
import { useTranslations } from "@/lib/i18n/use-translations"
import { Bubble, BubbleContent } from "@/styles/radix-rhea/ui/bubble"
import { Button } from "@/styles/radix-rhea/ui/button"
import { Marker, MarkerContent } from "@/styles/radix-rhea/ui/marker"
import { Message, MessageContent } from "@/styles/radix-rhea/ui/message"

type CheckpointPart = Extract<
  CheckpointDemoMessage["parts"][number],
  { type: "data-checkpoint" }
>

export function CheckpointDemo() {
  const copyText = useCopy()
  const { t, locale } = useTranslations()
  const copy = useMemo(() => demoCopyForLocale(locale), [locale])
  const chat = useMemo(() => createCheckpointDemoChat(copy), [copy])
  const initialMessages = useMemo(() => chat.get(), [chat])
  const transport = useMemo(() => chat.transport({ delayMs: 20 }), [chat])

  const { messages, sendMessage, setMessages, status } = useChat({
    id: locale,
    messages: initialMessages,
    transport,
  })
  const nextMessage = chat.next(messages)
  const busy = status === "submitted" || status === "streaming"

  function restore(messageId: string) {
    const index = messages.findIndex((message) => message.id === messageId)

    if (index === -1) {
      return
    }

    setMessages(messages.slice(0, index + 1))
  }

  return (
    <div className="flex min-h-72 w-full max-w-sm flex-col gap-4 py-6 text-sm">
      {messages.map((message) => {
        const checkpoint = message.parts.find(
          (part): part is CheckpointPart => part.type === "data-checkpoint"
        )
        const index = messages.findIndex((item) => item.id === message.id)
        const canRestore = index < messages.length - 1

        return (
          <React.Fragment key={message.id}>
            {message.role === "user" ? (
              <Message align="end">
                <MessageContent>
                  <Bubble align="end" variant="muted">
                    <BubbleContent>
                      {copyText(getMessageText(message))}
                    </BubbleContent>
                  </Bubble>
                </MessageContent>
              </Message>
            ) : (
              <Message>
                <MessageContent>
                  <p>{copyText(getMessageText(message))}</p>
                </MessageContent>
              </Message>
            )}
            {checkpoint && (
              <Marker variant="separator">
                <MarkerContent className="inline-flex items-center gap-2">
                  {copyText(checkpoint.data.label)}
                  {canRestore && (
                    <Button
                      size="xs"
                      variant="outline"
                      aria-label={fillMessage(
                        t("examples.checkpoint.restoreTo"),
                        { label: copyText(checkpoint.data.label) }
                      )}
                      onClick={() => restore(message.id)}
                    >
                      {t("visitor.restore")}
                    </Button>
                  )}
                </MarkerContent>
              </Marker>
            )}
          </React.Fragment>
        )
      })}
      {!busy && nextMessage && (
        <Button
          variant="outline"
          size="sm"
          className="mt-auto self-start"
          onClick={() => sendMessage(nextMessage)}
        >
          {t("examples.continue")}
        </Button>
      )}
    </div>
  )
}
