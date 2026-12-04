"use client"

import * as React from "react"
import { useMemo } from "react"
import { useChat } from "@ai-sdk/react"

import {
  createReasoningDemoChat,
  demoCopyForLocale,
  getMessageText,
} from "@/lib/ai"
import { useCopy } from "@/lib/i18n/use-copy"
import { useTranslations } from "@/lib/i18n/use-translations"
import { Bubble, BubbleContent } from "@/styles/aria-rhea/ui/bubble"
import { Button } from "@/styles/aria-rhea/ui/button"
import { Message, MessageContent } from "@/styles/aria-rhea/ui/message"
import {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceLine,
  TraceTitle,
} from "@/styles/aria-rhea/ui/trace"

function ReasoningRow({
  text,
  running,
  defaultExpanded,
}: {
  text: string
  running: boolean
  defaultExpanded?: boolean
}) {
  const copyText = useCopy()
  const { t } = useTranslations()
  const [open, setOpen] = React.useState(defaultExpanded)

  const line = (
    <TraceLine status={running ? "running" : undefined}>
      <TraceTitle>
        {running
          ? t("examples.heading.h034")
          : t("examples.trace.thoughtFor5s")}
      </TraceTitle>
    </TraceLine>
  )

  if (text.length === 0) {
    return line
  }

  return (
    <TraceCollapsible isExpanded={open ?? running} onExpandedChange={setOpen}>
      <TraceCollapsibleTrigger>{line}</TraceCollapsibleTrigger>
      <TraceCollapsibleContent className="whitespace-pre-wrap">
        {copyText(text)}
      </TraceCollapsibleContent>
    </TraceCollapsible>
  )
}

export function ReasoningDemo() {
  const copyText = useCopy()
  const { t, locale } = useTranslations()
  const chat = useMemo(
    () => createReasoningDemoChat(demoCopyForLocale(locale)),
    [locale]
  )
  const transcript = chat.get()
  const [question] = chat.get(1)
  const transport = chat.transport({ delayMs: 20 })

  const { messages, sendMessage, setMessages, status } = useChat({
    id: locale,
    messages: transcript,
    transport,
  })
  const busy = status === "submitted" || status === "streaming"

  return (
    <div className="flex min-h-72 w-full max-w-sm flex-col gap-4 py-6 text-sm">
      {messages.map((message) => {
        if (message.role === "user") {
          return (
            <Message key={message.id} align="end">
              <MessageContent>
                <Bubble align="end" variant="muted">
                  <BubbleContent>
                    {copyText(getMessageText(message))}
                  </BubbleContent>
                </Bubble>
              </MessageContent>
            </Message>
          )
        }

        const streaming = busy && message === messages.at(-1)
        const reasoning = message.parts.filter(
          (part) => part.type === "reasoning"
        )
        const text = copyText(getMessageText(message))

        return (
          <Message key={message.id}>
            <MessageContent className="gap-4">
              {reasoning.length > 0 && (
                <Trace>
                  {reasoning.map((part, index) => (
                    <ReasoningRow
                      key={index}
                      text={part.text}
                      running={streaming && part.state === "streaming"}
                      defaultExpanded={busy ? undefined : true}
                    />
                  ))}
                </Trace>
              )}
              {text && <p>{copyText(text)}</p>}
            </MessageContent>
          </Message>
        )
      })}
      {!busy && (
        <Button
          variant="outline"
          size="sm"
          className="mt-auto self-start"
          onPress={() => {
            setMessages([])
            sendMessage(question)
          }}
        >
          {t("visitor.replay")}
        </Button>
      )}
    </div>
  )
}
