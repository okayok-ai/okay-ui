"use client"

import * as React from "react"
import { useMemo } from "react"
import { useChat } from "@ai-sdk/react"
import { TerminalIcon } from "lucide-react"

import {
  createTerminalDemoChat,
  demoCopyForLocale,
  getMessageText,
  type TerminalDemoMessage,
} from "@/lib/ai"
import { fillMessage } from "@/lib/i18n/messages"
import { useCopy } from "@/lib/i18n/use-copy"
import { useTranslations } from "@/lib/i18n/use-translations"
import { Bubble, BubbleContent } from "@/styles/aria-rhea/ui/bubble"
import { Button } from "@/styles/aria-rhea/ui/button"
import { CodeBlock, CodeBlockContent } from "@/styles/aria-rhea/ui/code-block"
import { Message, MessageContent } from "@/styles/aria-rhea/ui/message"
import {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "@/styles/aria-rhea/ui/trace"

type ChatMessage = TerminalDemoMessage

type ToolPart = Extract<
  ChatMessage["parts"][number],
  { type: "tool-runCommand" }
>

function getTitle(
  part: ToolPart,
  running: boolean,
  t: (key: string) => string
) {
  const command = part.input?.command ?? ""

  if (part.state === "output-available") {
    return part.output.exitCode === 0
      ? fillMessage(t("examples.trace.ranCommand"), { command })
      : fillMessage(t("examples.trace.exitedWithCode"), {
          command,
          code: part.output.exitCode,
        })
  }

  return running
    ? fillMessage(t("examples.trace.runningCommand"), { command })
    : fillMessage(t("examples.trace.failedToRunCommand"), { command })
}

function getOutput(message: ChatMessage, toolCallId: string) {
  for (const part of message.parts) {
    if (part.type === "data-terminal" && part.id === toolCallId) {
      return part.data.output
    }
  }

  return ""
}

function CommandRow({
  part,
  output,
  streaming,
  defaultExpanded,
}: {
  part: ToolPart
  output: string
  streaming: boolean
  defaultExpanded?: boolean
}) {
  const [open, setOpen] = React.useState(defaultExpanded)
  const { t } = useTranslations()
  const running =
    streaming &&
    (part.state === "input-streaming" || part.state === "input-available")
  const failed =
    !running &&
    (part.state !== "output-available" || part.output.exitCode !== 0)

  return (
    <TraceCollapsible
      isExpanded={open ?? (running && output.length > 0)}
      onExpandedChange={setOpen}
    >
      <TraceCollapsibleTrigger>
        <TraceLine status={running ? "running" : failed ? "error" : undefined}>
          <TraceIcon>
            <TerminalIcon />
          </TraceIcon>
          <TraceTitle>{getTitle(part, running, t)}</TraceTitle>
        </TraceLine>
      </TraceCollapsibleTrigger>
      <TraceCollapsibleContent>
        <CodeBlock size="sm">
          <CodeBlockContent wrap className="max-h-64">
            {part.state === "output-error" ? part.errorText : output}
          </CodeBlockContent>
        </CodeBlock>
      </TraceCollapsibleContent>
    </TraceCollapsible>
  )
}

export function TerminalDemo() {
  const { t, locale } = useTranslations()
  const copyText = useCopy()
  const copy = useMemo(() => demoCopyForLocale(locale), [locale])
  const chat = useMemo(() => createTerminalDemoChat(copy), [copy])
  const initialMessages = useMemo(() => chat.get(), [chat])
  const [question] = useMemo(() => chat.get(1), [chat])
  const transport = useMemo(() => chat.transport({ delayMs: 20 }), [chat])

  const { messages, sendMessage, setMessages, status } = useChat({
    id: locale,
    messages: initialMessages,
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
        const tools = message.parts.filter(
          (part) => part.type === "tool-runCommand"
        )
        const text = getMessageText(message)

        return (
          <Message key={message.id}>
            <MessageContent className="gap-4">
              {tools.length > 0 && (
                <Trace>
                  {tools.map((part) => (
                    <CommandRow
                      key={part.toolCallId}
                      part={part}
                      output={getOutput(message, part.toolCallId)}
                      streaming={streaming}
                      defaultExpanded={busy ? undefined : part === tools.at(-1)}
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
