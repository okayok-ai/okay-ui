"use client"

import * as React from "react"
import { useMemo } from "react"
import { useChat } from "@ai-sdk/react"
import {
  ArrowUpRightIcon,
  CircleAlertIcon,
  CircleCheckIcon,
  GlobeIcon,
  LoaderCircleIcon,
} from "lucide-react"

import {
  createTraceDemoChat,
  demoCopyForLocale,
  getMessageText,
  type TraceDemoMessage,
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

type Part = TraceDemoMessage["parts"][number]

function ThinkingRow({ text, running }: { text: string; running: boolean }) {
  const { t } = useTranslations()
  const copyText = useCopy()
  const [open, setOpen] = React.useState<boolean>()

  const line = (
    <TraceLine status={running ? "running" : undefined}>
      <TraceIcon>
        {running ? (
          <LoaderCircleIcon className="animate-spin" />
        ) : (
          <CircleCheckIcon />
        )}
      </TraceIcon>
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

function ToolRow({
  part,
  streaming,
  defaultOpen,
}: {
  part: Extract<Part, { type: "tool-runCommand" }>
  streaming: boolean
  defaultOpen?: boolean
}) {
  const { t } = useTranslations()
  const command = part.input?.command

  if (part.state === "output-available" || part.state === "output-error") {
    const failed = part.state === "output-error"

    return (
      <TraceCollapsible defaultExpanded={defaultOpen}>
        <TraceCollapsibleTrigger>
          <TraceLine status={failed ? "error" : undefined}>
            <TraceIcon>
              {failed ? <CircleAlertIcon /> : <CircleCheckIcon />}
            </TraceIcon>
            <TraceTitle>
              {failed
                ? t("examples.trace.failedToRun")
                : t("examples.trace.ran")}{" "}
              {command}
            </TraceTitle>
          </TraceLine>
        </TraceCollapsibleTrigger>
        <TraceCollapsibleContent>
          {failed ? (
            <CodeBlock size="sm" variant="destructive">
              <CodeBlockContent wrap className="max-h-64">
                {part.errorText}
              </CodeBlockContent>
            </CodeBlock>
          ) : (
            <CodeBlock size="sm">
              <CodeBlockContent wrap className="max-h-64">
                {part.output.stdout}
              </CodeBlockContent>
            </CodeBlock>
          )}
        </TraceCollapsibleContent>
      </TraceCollapsible>
    )
  }

  return (
    <TraceLine status={streaming ? "running" : "error"}>
      <TraceIcon>
        {streaming ? (
          <LoaderCircleIcon className="animate-spin" />
        ) : (
          <CircleAlertIcon />
        )}
      </TraceIcon>
      <TraceTitle>
        {streaming
          ? t("examples.trace.running")
          : t("examples.trace.failedToRun")}{" "}
        {command}
      </TraceTitle>
    </TraceLine>
  )
}

function SourcesRow({
  sources,
  running,
}: {
  sources: Extract<Part, { type: "source-url" }>[]
  running: boolean
}) {
  const { t } = useTranslations()
  const copyText = useCopy()
  return (
    <TraceCollapsible>
      <TraceCollapsibleTrigger>
        <TraceLine status={running ? "running" : undefined}>
          <TraceIcon>
            {running ? (
              <LoaderCircleIcon className="animate-spin" />
            ) : (
              <GlobeIcon />
            )}
          </TraceIcon>
          <TraceTitle>
            {fillMessage(
              t(
                running
                  ? "examples.trace.usingSources"
                  : "examples.trace.usedSources"
              ),
              { count: sources.length }
            )}
          </TraceTitle>
        </TraceLine>
      </TraceCollapsibleTrigger>
      <TraceCollapsibleContent>
        <Trace>
          {sources.map((source) => (
            <a
              key={source.url}
              href={source.url}
              target="_blank"
              rel="noreferrer"
            >
              <TraceLine>
                <TraceIcon>
                  <GlobeIcon />
                </TraceIcon>
                <TraceTitle>
                  {source.title
                    ? copyText(source.title)
                    : new URL(source.url).hostname}
                  <span className="sr-only">
                    {" "}
                    {t("examples.opensInNewTab")}
                  </span>
                </TraceTitle>
                <TraceIcon>
                  <ArrowUpRightIcon />
                </TraceIcon>
              </TraceLine>
            </a>
          ))}
        </Trace>
      </TraceCollapsibleContent>
    </TraceCollapsible>
  )
}

export function TraceDemo() {
  const { t, locale } = useTranslations()
  const copyText = useCopy()
  const copy = useMemo(() => demoCopyForLocale(locale), [locale])
  const chat = useMemo(() => createTraceDemoChat(copy), [copy])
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
        const rows = message.parts.filter(
          (part) => part.type === "reasoning" || part.type === "tool-runCommand"
        )
        const sources = message.parts.filter(
          (part) => part.type === "source-url"
        )
        const text = getMessageText(message)

        return (
          <Message key={message.id}>
            <MessageContent className="gap-4">
              {rows.length + sources.length > 0 && (
                <Trace>
                  {rows.map((part, index) =>
                    part.type === "reasoning" ? (
                      <ThinkingRow
                        key={index}
                        text={part.text}
                        running={streaming && part.state === "streaming"}
                      />
                    ) : part.type === "tool-runCommand" ? (
                      <ToolRow
                        key={part.toolCallId}
                        part={part}
                        streaming={streaming}
                        defaultOpen={index === 2}
                      />
                    ) : null
                  )}
                  {sources.length > 0 && (
                    <SourcesRow
                      sources={sources}
                      running={streaming && text.length === 0}
                    />
                  )}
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
