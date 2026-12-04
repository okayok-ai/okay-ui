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
  createChainOfThoughtDemoChat,
  demoCopyForLocale,
  getMessageText,
  type ChainOfThoughtMessage,
} from "@/lib/ai"
import { fillMessage } from "@/lib/i18n/messages"
import { useCopy } from "@/lib/i18n/use-copy"
import { useTranslations } from "@/lib/i18n/use-translations"
import { Badge } from "@/styles/aria-rhea/ui/badge"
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

type StepPart = Extract<
  ChainOfThoughtMessage["parts"][number],
  { type: "tool-searchWeb" | "tool-readBuildLog" | "tool-searchCode" }
>

function StatusIcon({ status }: { status?: "running" | "error" }) {
  if (status === "running") {
    return <LoaderCircleIcon className="animate-spin" />
  }

  return status === "error" ? <CircleAlertIcon /> : <CircleCheckIcon />
}

function Step({
  title,
  status,
  defaultExpanded,
  children,
}: {
  title: string
  status?: "running" | "error"
  defaultExpanded?: boolean
  children?: React.ReactNode
}) {
  const line = (
    <TraceLine status={status}>
      <TraceIcon>
        <StatusIcon status={status} />
      </TraceIcon>
      <TraceTitle>{title}</TraceTitle>
    </TraceLine>
  )

  if (!children) {
    return line
  }

  return (
    <TraceCollapsible defaultExpanded={defaultExpanded}>
      <TraceCollapsibleTrigger>{line}</TraceCollapsibleTrigger>
      <TraceCollapsibleContent>{children}</TraceCollapsibleContent>
    </TraceCollapsible>
  )
}

function StepRow({ part, streaming }: { part: StepPart; streaming: boolean }) {
  const { t } = useTranslations()
  const copyText = useCopy()

  const status =
    part.state === "output-available"
      ? undefined
      : part.state === "output-error" || !streaming
        ? "error"
        : "running"
  const error = part.state === "output-error" && (
    <CodeBlock size="sm" variant="destructive">
      <CodeBlockContent wrap className="max-h-64">
        {part.errorText}
      </CodeBlockContent>
    </CodeBlock>
  )

  if (part.type === "tool-searchWeb") {
    return (
      <Step
        status={status}
        title={fillMessage(
          t(
            status === "running"
              ? "examples.chain.searchingWeb"
              : status === "error"
                ? "examples.chain.failedSearchWeb"
                : "examples.chain.searchedWeb"
          ),
          { query: part.input?.query ?? "" }
        )}
      >
        {error ||
          (part.state === "output-available" && (
            <Trace>
              {part.output.results.map((result) => (
                <a
                  key={result.url}
                  href={result.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  <TraceLine>
                    <TraceIcon>
                      <GlobeIcon />
                    </TraceIcon>
                    <TraceTitle>
                      {copyText(result.title)}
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
          ))}
      </Step>
    )
  }

  if (part.type === "tool-readBuildLog") {
    return (
      <Step
        status={status}
        defaultExpanded
        title={fillMessage(
          t(
            status === "running"
              ? "examples.chain.readingLog"
              : status === "error"
                ? "examples.chain.failedReadLog"
                : "examples.chain.readLog"
          ),
          { deployment: part.input?.deployment ?? "" }
        )}
      >
        {error ||
          (part.state === "output-available" && (
            <CodeBlock size="sm">
              <CodeBlockContent wrap className="max-h-64">
                {part.output.log}
              </CodeBlockContent>
            </CodeBlock>
          ))}
      </Step>
    )
  }

  return (
    <Step
      status={status}
      title={fillMessage(
        t(
          status === "running"
            ? "examples.chain.searchingCode"
            : status === "error"
              ? "examples.chain.failedSearchCode"
              : "examples.chain.searchedCode"
        ),
        { query: part.input?.query ?? "" }
      )}
    >
      {error ||
        (part.state === "output-available" && (
          <div className="flex flex-wrap gap-1.5">
            {part.output.files.map((file) => (
              <Badge key={file} variant="secondary" className="font-mono">
                {file}
              </Badge>
            ))}
          </div>
        ))}
    </Step>
  )
}

function ChainOfThought({
  steps,
  streaming,
  answering,
}: {
  steps: StepPart[]
  streaming: boolean
  answering: boolean
}) {
  const { t } = useTranslations()
  const [open, setOpen] = React.useState<boolean>()
  const running = streaming && !answering
  const failed = steps.filter((part) => part.state === "output-error").length
  const status = running ? "running" : failed > 0 ? "error" : undefined

  return (
    <Trace>
      <TraceCollapsible isExpanded={open ?? running} onExpandedChange={setOpen}>
        <TraceCollapsibleTrigger>
          <TraceLine status={status}>
            <TraceIcon>
              <StatusIcon status={status} />
            </TraceIcon>
            <TraceTitle>
              {running
                ? t("examples.chain.researching")
                : fillMessage(
                    t(
                      failed > 0
                        ? "examples.chain.researchedFailed"
                        : "examples.chain.researchedSteps"
                    ),
                    { count: steps.length, failed }
                  )}
            </TraceTitle>
          </TraceLine>
        </TraceCollapsibleTrigger>
        <TraceCollapsibleContent>
          <Trace>
            {steps.map((part) => (
              <StepRow
                key={part.toolCallId}
                part={part}
                streaming={streaming}
              />
            ))}
          </Trace>
        </TraceCollapsibleContent>
      </TraceCollapsible>
    </Trace>
  )
}

export function ChainOfThoughtDemo() {
  const { t, locale } = useTranslations()
  const copyText = useCopy()
  const copy = useMemo(() => demoCopyForLocale(locale), [locale])
  const chat = useMemo(() => createChainOfThoughtDemoChat(copy), [copy])
  const transcript = useMemo(() => chat.get(), [chat])
  const [question] = useMemo(() => chat.get(1), [chat])
  const transport = useMemo(() => chat.transport({ delayMs: 20 }), [chat])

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
        const steps = message.parts.filter(
          (part) =>
            part.type === "tool-searchWeb" ||
            part.type === "tool-readBuildLog" ||
            part.type === "tool-searchCode"
        )
        const text = getMessageText(message)

        return (
          <Message key={message.id}>
            <MessageContent className="gap-4">
              {steps.length > 0 && (
                <ChainOfThought
                  steps={steps}
                  streaming={streaming}
                  answering={text.length > 0}
                />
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
