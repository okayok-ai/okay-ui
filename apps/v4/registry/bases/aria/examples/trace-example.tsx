"use client"

import * as React from "react"
import { useChat } from "@ai-sdk/react"
import {
  isToolUIPart,
  lastAssistantMessageIsCompleteWithApprovalResponses,
  type UIDataTypes,
  type UIMessage,
} from "ai"
import { Button as ButtonPrimitive } from "react-aria-components"

import { createChat } from "@/lib/ai"
import { fillMessage } from "@/lib/i18n/messages"
import { useCopy } from "@/lib/i18n/use-copy"
import { useTranslations } from "@/lib/i18n/use-translations"
import {
  Example,
  ExampleWrapper,
} from "@/registry/bases/aria/components/example"
import { Badge } from "@/registry/bases/aria/ui/badge"
import { Bubble, BubbleContent } from "@/registry/bases/aria/ui/bubble"
import { Button } from "@/registry/bases/aria/ui/button"
import {
  CodeBlock,
  CodeBlockContent,
  CodeBlockHeader,
  CodeBlockTitle,
} from "@/registry/bases/aria/ui/code-block"
import {
  Dialog,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/registry/bases/aria/ui/dialog"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@/registry/bases/aria/ui/item"
import { Message, MessageContent } from "@/registry/bases/aria/ui/message"
import {
  Sheet,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/registry/bases/aria/ui/sheet"
import {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "@/registry/bases/aria/ui/trace"
import { IconPlaceholder } from "@/app/(create)/components/icon-placeholder"

function reasoningText(t: (key: string) => string) {
  return `${t("chatPreview.slow.intro")}

${t("examples.phrase.p019")}

${t("chatPreview.slow.cache")}`
}

export default function TraceExample() {
  return (
    <ExampleWrapper>
      <TraceChat />
      <TraceRows />
      <TraceToolCalls />
      <TraceReasoning />
      <TraceChainOfThought />
      <TraceTask />
      <TraceSources />
      <TraceTurn />
    </ExampleWrapper>
  )
}

type ChatbotMessage = UIMessage<
  unknown,
  UIDataTypes,
  {
    getWeather: {
      input: { city: string }
      output: { location: string; temperature: number; condition: string }
    }
    searchWikipedia: {
      input: { query: string }
      output: { results: { title: string; url: string }[] }
    }
    fetchPage: {
      input: { url: string }
      output: { status: number; title: string; excerpt: string }
    }
    readFile: {
      input: { path: string }
      output: { path: string; content: string }
    }
    runCommand: {
      input: { command: string }
      output: { stdout: string }
    }
  }
>

type ChatbotPart = ChatbotMessage["parts"][number]

type ReasoningPart = Extract<ChatbotPart, { type: "reasoning" }>

type ToolPart = Extract<ChatbotPart, { toolCallId: string }>

type ApprovalResponse = { id: string; approved: boolean }

function readmeText(t: (key: string) => string) {
  return `# Acme Chat

${t("examples.phrase.p020")}

## ${t("examples.navigationMenu.gettingStarted")}

pnpm install
pnpm dev

## ${t("examples.trace.readmeChatRoute")}

${fillMessage(t("examples.trace.readmeChatRouteNote"), {
  path: "app/api/chat/route.ts",
  env: "AI_GATEWAY_API_KEY",
})}`
}

function createTraceChat(t: (key: string) => string) {
  return createChat<ChatbotMessage>()
    .user(t("chatPreview.trace.weatherAsk"))
    .sleep(800)
    .assistant(({ writer }) => {
      writer.reasoning(t("chatPreview.trace.weatherReason"))
      writer
        .tool("getWeather", { input: { city: "Lisbon" } })
        .sleep(1200)
        .output({
          location: "Lisbon, Portugal",
          temperature: 18,
          condition: t("chatPreview.trace.clear"),
        })
      writer
        .tool("getWeather", { input: { city: "Tokyo" } })
        .sleep(600)
        .output({
          location: "Tokyo, Japan",
          temperature: 26,
          condition: t("chatPreview.trace.clearSky"),
        })
      writer.text(t("chatPreview.trace.weatherReply"))
    })
    .user(t("chatPreview.trace.wikiAsk"))
    .sleep(800)
    .assistant(({ writer }) => {
      writer.reasoning(t("chatPreview.trace.wikiReason"))
      writer
        .tool("searchWikipedia", { input: { query: "Voyager probes" } })
        .sleep(1000)
        .output({
          results: [
            {
              title: "Voyager program",
              url: "https://en.wikipedia.org/wiki/Voyager_program",
            },
            {
              title: "Voyager 1",
              url: "https://en.wikipedia.org/wiki/Voyager_1",
            },
            {
              title: "Voyager 2",
              url: "https://en.wikipedia.org/wiki/Voyager_2",
            },
          ],
        })
      writer
        .tool("fetchPage", {
          input: { url: "https://en.wikipedia.org/wiki/Voyager_1" },
        })
        .sleep(900)
        .output({
          status: 200,
          title: "Voyager 1 - Wikipedia",
          excerpt: t("chatPreview.trace.wikiExcerpt"),
        })
      writer.text(t("chatPreview.trace.wikiReply"))
      writer.sourceUrl({
        url: "https://en.wikipedia.org/wiki/Voyager_program",
        title: "Voyager program",
      })
      writer.sourceUrl({
        url: "https://en.wikipedia.org/wiki/Voyager_1",
        title: "Voyager 1",
      })
    })
    .user(t("chatPreview.trace.readmeAsk"))
    .sleep(800)
    .assistant(({ writer }) => {
      writer.reasoning(t("chatPreview.trace.readmeReason"))
      writer
        .tool("readFile", { input: { path: "README.md" } })
        .sleep(700)
        .output({ path: "README.md", content: readmeText(t) })
      writer
        .tool("readFile", { input: { path: "CHANGELOG.md" } })
        .sleep(500)
        .error("ENOENT: no such file or directory, open 'CHANGELOG.md'")
      writer.tool("runCommand", {
        input: { command: "node --version" },
        needsApproval: true,
        output: { stdout: "v24.18.0" },
      })
    })
    .assistant(({ writer, toolCall }) => {
      writer.text(
        toolCall?.approved
          ? t("chatPreview.trace.readmeYes")
          : t("chatPreview.trace.readmeNo")
      )
    })
}

function TraceChat() {
  const { locale, t } = useTranslations()
  const script = React.useMemo(() => {
    const chatbot = createTraceChat(t)
    return {
      chatbot,
      transport: chatbot.transport({ delayMs: 20 }),
    }
  }, [t])
  const {
    messages,
    sendMessage,
    setMessages,
    status,
    addToolApprovalResponse,
  } = useChat<ChatbotMessage>({
    id: locale,
    messages: script.chatbot.get(0),
    transport: script.transport,
    sendAutomaticallyWhen: lastAssistantMessageIsCompleteWithApprovalResponses,
  })
  const nextMessage = script.chatbot.next(messages)
  const isBusy = status === "submitted" || status === "streaming"
  const lastMessage = messages.at(-1)

  function handleClick() {
    if (nextMessage) {
      void sendMessage(nextMessage)
      return
    }

    setMessages(script.chatbot.get(0))
  }

  return (
    <Example title={t("typeset.item.chat")} containerClassName="md:col-span-2">
      <div className="flex min-h-96 w-full max-w-xl flex-col gap-6 text-sm">
        {messages.map((message) => (
          <ChatbotMessageItem
            key={message.id}
            message={message}
            isStreaming={isBusy && message.id === lastMessage?.id}
            onApprovalResponse={(response) =>
              void addToolApprovalResponse(response)
            }
          />
        ))}
        {status === "submitted" && (
          <Trace>
            <ActivityRow
              status="running"
              icon={<BrainGlyph />}
              title={t("examples.heading.h034")}
            />
          </Trace>
        )}
        <Button
          variant="outline"
          size="sm"
          className="mt-auto self-start"
          isDisabled={isBusy}
          onPress={handleClick}
        >
          {nextMessage ? t("examples.textarea.sendMessage") : t("create.reset")}
        </Button>
      </div>
    </Example>
  )
}

function ChatbotMessageItem({
  message,
  isStreaming,
  onApprovalResponse,
}: {
  message: ChatbotMessage
  isStreaming: boolean
  onApprovalResponse: (response: ApprovalResponse) => void
}) {
  const { t } = useTranslations()
  const copyText = useCopy()

  if (message.role === "user") {
    return (
      <Message align="end">
        <MessageContent>
          <Bubble align="end" variant="muted">
            <BubbleContent>
              {message.parts
                .map((part) => (part.type === "text" ? part.text : ""))
                .join("")}
            </BubbleContent>
          </Bubble>
        </MessageContent>
      </Message>
    )
  }

  const { runs, sources } = groupParts(message.parts)

  return (
    <Message align="start">
      <MessageContent className="gap-3">
        {runs.map((run) => {
          if (run.type === "text") {
            return (
              <p key={run.key} className="leading-relaxed">
                {run.text}
              </p>
            )
          }

          if (run.type === "approval") {
            return (
              <ToolApproval
                key={run.key}
                part={run.part}
                onApprovalResponse={onApprovalResponse}
              />
            )
          }

          return (
            <Trace key={run.key}>
              {run.parts.map((part, index) =>
                part.type === "reasoning" ? (
                  <ReasoningActivity
                    key={`reasoning-${index}`}
                    part={part}
                    isStreaming={isStreaming}
                  />
                ) : (
                  <ToolActivity
                    key={part.toolCallId}
                    part={part}
                    isStreaming={isStreaming}
                  />
                )
              )}
            </Trace>
          )
        })}
        {!isStreaming && sources.length > 0 && (
          <Trace>
            <ActivityRow
              icon={<LinkGlyph />}
              title={fillMessage(t("examples.trace.usedSources"), {
                count: sources.length,
              })}
            >
              <Trace>
                {sources.map((source) => (
                  <LinkActivity
                    key={source.url}
                    href={source.url}
                    title={copyText(source.title ?? source.url)}
                  />
                ))}
              </Trace>
            </ActivityRow>
          </Trace>
        )}
      </MessageContent>
    </Message>
  )
}

// Each run of reasoning and tool parts becomes one group. A text part or a
// pending approval ends the run. Sources are shown once at the end.
function groupParts(parts: ChatbotPart[]) {
  const runs: (
    | { type: "text"; key: string; text: string }
    | { type: "approval"; key: string; part: ToolPart }
    | { type: "activity"; key: string; parts: (ReasoningPart | ToolPart)[] }
  )[] = []
  const sources: Extract<ChatbotPart, { type: "source-url" }>[] = []

  parts.forEach((part, index) => {
    const last = runs.at(-1)

    if (part.type === "source-url") {
      if (!sources.some((source) => source.url === part.url)) {
        sources.push(part)
      }
      return
    }

    if (part.type === "text") {
      if (last?.type === "text") {
        last.text += part.text
      } else if (part.text.trim()) {
        runs.push({ type: "text", key: `text-${index}`, text: part.text })
      }
      return
    }

    if (isToolUIPart(part) && part.state === "approval-requested") {
      runs.push({ type: "approval", key: part.toolCallId, part })
      return
    }

    if (part.type === "reasoning" || isToolUIPart(part)) {
      if (last?.type === "activity") {
        last.parts.push(part)
      } else {
        runs.push({ type: "activity", key: `activity-${index}`, parts: [part] })
      }
    }
  })

  return { runs, sources }
}

function ReasoningActivity({
  part,
  isStreaming,
}: {
  part: ReasoningPart
  isStreaming: boolean
}) {
  const { t } = useTranslations()
  const running = isStreaming && part.state === "streaming"
  const text = part.text.trim()
  const [open, setOpen] = React.useState<boolean>()

  if (!text) {
    return (
      <ActivityRow
        status={running ? "running" : undefined}
        icon={<BrainGlyph />}
        title={
          running
            ? t("chatPreview.slow.thinking")
            : t("chatPreview.slow.thought")
        }
      />
    )
  }

  return (
    <TraceCollapsible isExpanded={open ?? running} onExpandedChange={setOpen}>
      <TraceCollapsibleTrigger>
        <TraceLine status={running ? "running" : undefined}>
          <TraceIcon>
            <BrainGlyph />
          </TraceIcon>
          <TraceTitle>
            {running
              ? t("chatPreview.slow.thinking")
              : t("chatPreview.slow.thought")}
          </TraceTitle>
        </TraceLine>
      </TraceCollapsibleTrigger>
      <TraceCollapsibleContent className="whitespace-pre-wrap">
        {text}
      </TraceCollapsibleContent>
    </TraceCollapsible>
  )
}

function ToolActivity({
  part,
  isStreaming,
}: {
  part: ToolPart
  isStreaming: boolean
}) {
  const { t } = useTranslations()
  const props = { part, isStreaming }

  switch (part.type) {
    case "tool-getWeather": {
      const city = part.input?.city

      return (
        <ToolRow
          {...props}
          icon={<SunGlyph />}
          title={{
            running: fillMessage(t("examples.trace.gettingWeather"), {
              city: city ?? "",
            }),
            done: fillMessage(t("examples.trace.gotWeather"), {
              city: city ?? "",
            }),
            failed: fillMessage(t("examples.trace.weatherFailed"), {
              city: city ?? "",
            }),
          }}
        >
          {part.state === "output-available" && (
            <ToolInputOutput
              input={part.input}
              output={`${part.output.location}\n${part.output.temperature}°C, ${part.output.condition}`}
            />
          )}
        </ToolRow>
      )
    }

    case "tool-searchWikipedia": {
      const query = part.input?.query

      return (
        <ToolRow
          {...props}
          icon={<BookGlyph />}
          title={{
            running: fillMessage(t("examples.trace.searchingWiki"), {
              query: query ?? "",
            }),
            done: fillMessage(t("examples.trace.searchedWiki"), {
              query: query ?? "",
            }),
            failed: fillMessage(t("examples.trace.wikiFailed"), {
              query: query ?? "",
            }),
          }}
        >
          {part.state === "output-available" && (
            <Trace>
              {part.output.results.map((result) => (
                <LinkActivity
                  key={result.url}
                  href={result.url}
                  title={result.title}
                />
              ))}
            </Trace>
          )}
        </ToolRow>
      )
    }

    case "tool-fetchPage": {
      const url = part.input?.url?.replace(/^https?:\/\//, "")

      return (
        <ToolRow
          {...props}
          icon={<GlobeGlyph />}
          title={{
            running: fillMessage(t("examples.trace.fetching"), {
              url: url ?? "",
            }),
            done: fillMessage(t("examples.trace.fetched"), { url: url ?? "" }),
            failed: fillMessage(t("examples.trace.fetchFailed"), {
              url: url ?? "",
            }),
          }}
        >
          {part.state === "output-available" && (
            <ToolInputOutput
              input={part.input}
              output={`HTTP ${part.output.status} · ${part.output.title}\n\n${part.output.excerpt}`}
            />
          )}
        </ToolRow>
      )
    }

    case "tool-readFile": {
      if (part.state === "output-available") {
        return (
          <FileActivity path={part.output.path} content={part.output.content} />
        )
      }

      const path = part.input?.path

      return (
        <ToolRow
          {...props}
          icon={<FileGlyph />}
          title={{
            running: fillMessage(t("examples.tool.readingPath"), {
              path: path ?? "",
            }),
            done: fillMessage(t("examples.tool.readPath"), {
              path: path ?? "",
            }),
            failed: fillMessage(t("examples.tool.failedReadPath"), {
              path: path ?? "",
            }),
          }}
        />
      )
    }

    case "tool-runCommand": {
      const command = part.input?.command

      return (
        <ToolRow
          {...props}
          icon={<TerminalGlyph />}
          title={{
            running: fillMessage(t("examples.trace.runningCommand"), {
              command: command ?? "",
            }),
            done: fillMessage(t("examples.trace.ranCommand"), {
              command: command ?? "",
            }),
            failed: fillMessage(t("examples.trace.failedToRunCommand"), {
              command: command ?? "",
            }),
            denied: fillMessage(t("examples.trace.deniedCommand"), {
              command: command ?? "",
            }),
          }}
        >
          {part.state === "output-available" && (
            <CodeBlock size="sm">
              <CodeBlockContent wrap className="max-h-64">
                {part.output.stdout}
              </CodeBlockContent>
            </CodeBlock>
          )}
        </ToolRow>
      )
    }

    default:
      return null
  }
}

// Maps a tool part's state to a row. `children` is what the finished row
// expands to show.
function ToolRow({
  part,
  isStreaming,
  icon,
  title,
  children,
}: {
  part: ToolPart
  isStreaming: boolean
  icon: React.ReactNode
  title: {
    running: string
    done: string
    failed: string
    denied?: string
  }
  children?: React.ReactNode
}) {
  const { t } = useTranslations()
  const running = isStreaming ? "running" : undefined
  const denied =
    title.denied ??
    fillMessage(t("examples.trace.deniedAction"), { action: title.running })

  switch (part.state) {
    case "input-streaming":
    case "input-available":
      return <ActivityRow status={running} icon={icon} title={title.running} />
    case "approval-requested":
      // A pending approval renders outside Trace, as ToolApproval.
      return null
    case "approval-responded":
      return part.approval.approved ? (
        <ActivityRow status={running} icon={icon} title={title.running} />
      ) : (
        <ActivityRow icon={icon} title={denied} />
      )
    case "output-denied":
      return <ActivityRow icon={icon} title={denied} />
    case "output-error":
      return (
        <ActivityRow status="error" icon={icon} title={title.failed}>
          <CodeBlock size="sm" variant="destructive">
            <CodeBlockContent wrap className="max-h-64">
              {part.errorText}
            </CodeBlockContent>
          </CodeBlock>
        </ActivityRow>
      )
    case "output-available":
      return (
        <ActivityRow icon={icon} title={title.done}>
          {children}
        </ActivityRow>
      )
  }
}

// Static when there is nothing to show, expandable otherwise.
function ActivityRow({
  status,
  icon,
  title,
  children,
}: {
  status?: "running" | "error"
  icon: React.ReactNode
  title: React.ReactNode
  children?: React.ReactNode
}) {
  const { t } = useTranslations()
  if (!children) {
    return (
      <TraceLine status={status}>
        <TraceIcon>{icon}</TraceIcon>
        <TraceTitle>{title}</TraceTitle>
      </TraceLine>
    )
  }

  return (
    <TraceCollapsible>
      <TraceCollapsibleTrigger>
        <TraceLine status={status}>
          <TraceIcon>{icon}</TraceIcon>
          <TraceTitle>{title}</TraceTitle>
        </TraceLine>
      </TraceCollapsibleTrigger>
      <TraceCollapsibleContent>{children}</TraceCollapsibleContent>
    </TraceCollapsible>
  )
}

// A pending approval is a prompt, not activity, so it is an Item. Once
// answered, the tool part renders as a Trace row again.
function ToolApproval({
  part,
  onApprovalResponse,
}: {
  part: ToolPart
  onApprovalResponse: (response: ApprovalResponse) => void
}) {
  const { t } = useTranslations()

  if (part.state !== "approval-requested" || part.type !== "tool-runCommand") {
    return null
  }

  const id = part.approval.id

  return (
    <Item variant="outline" size="sm">
      <ItemMedia variant="icon">
        <TerminalGlyph />
      </ItemMedia>
      <ItemContent>
        <ItemTitle>
          {fillMessage(t("examples.tool.runCommand"), {
            command: part.input.command,
          })}
        </ItemTitle>
        <ItemDescription>
          {t("visitor.theCommandRunsInThisProject")}
        </ItemDescription>
      </ItemContent>
      <ItemActions>
        <Button
          size="sm"
          variant="outline"
          onPress={() => onApprovalResponse({ id, approved: false })}
        >
          {t("visitor.deny")}
        </Button>
        <Button
          size="sm"
          onPress={() => onApprovalResponse({ id, approved: true })}
        >
          {t("visitor.approve")}
        </Button>
      </ItemActions>
    </Item>
  )
}

function LinkActivity({ href, title }: { href: string; title: string }) {
  const { t } = useTranslations()
  return (
    <a href={href} target="_blank" rel="noreferrer">
      <TraceLine>
        <TraceIcon>
          <GlobeGlyph />
        </TraceIcon>
        <TraceTitle>
          {title}
          <span className="sr-only">{t("examples.opensInNewTab")}</span>
        </TraceTitle>
        <TraceIcon>
          <ArrowUpRightGlyph />
        </TraceIcon>
      </TraceLine>
    </a>
  )
}

function FileActivity({ path, content }: { path: string; content: string }) {
  const { t } = useTranslations()
  return (
    <SheetTrigger>
      <ButtonPrimitive>
        <TraceLine>
          <TraceIcon>
            <FileGlyph />
          </TraceIcon>
          <TraceTitle>
            {fillMessage(t("examples.tool.readPath"), { path: path ?? "" })}
          </TraceTitle>
          <TraceIcon>
            <ChevronRightGlyph />
          </TraceIcon>
        </TraceLine>
      </ButtonPrimitive>
      <Sheet>
        <SheetHeader>
          <SheetTitle className="font-mono">{path}</SheetTitle>
          <SheetDescription>
            {fillMessage(t("examples.tool.lineCount"), {
              count: content.split("\n").length,
            })}
          </SheetDescription>
        </SheetHeader>
        <CodeBlock className="mx-4 mb-4 min-h-0 w-auto flex-1">
          <CodeBlockContent wrap>{content}</CodeBlockContent>
        </CodeBlock>
      </Sheet>
    </SheetTrigger>
  )
}

function ToolInputOutput({
  input,
  output,
}: {
  input: unknown
  output: string
}) {
  const { t } = useTranslations()
  return (
    <div className="flex flex-col gap-2">
      <CodeBlock size="sm">
        <CodeBlockHeader>
          <CodeBlockTitle>{t("examples.input")}</CodeBlockTitle>
        </CodeBlockHeader>
        <CodeBlockContent wrap className="max-h-64">
          {JSON.stringify(input)}
        </CodeBlockContent>
      </CodeBlock>
      <CodeBlock size="sm">
        <CodeBlockHeader>
          <CodeBlockTitle>{t("ui.preview.output")}</CodeBlockTitle>
        </CodeBlockHeader>
        <CodeBlockContent wrap className="max-h-64">
          {output}
        </CodeBlockContent>
      </CodeBlock>
    </div>
  )
}

function TraceRows() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.heading.h035")}>
      <Trace className="max-w-md">
        <TraceLine status="running">
          <TraceIcon>
            <FileSearchGlyph />
          </TraceIcon>
          <TraceTitle>{t("examples.more.m023")}</TraceTitle>
        </TraceLine>
        <TraceCollapsible>
          <TraceCollapsibleTrigger>
            <TraceLine>
              <TraceIcon>
                <TerminalGlyph />
              </TraceIcon>
              <TraceTitle>{t("examples.ranNode")}</TraceTitle>
            </TraceLine>
          </TraceCollapsibleTrigger>
          <TraceCollapsibleContent>
            <CodeBlock size="sm">
              <CodeBlockContent wrap className="max-h-64">
                v24.18.0
              </CodeBlockContent>
            </CodeBlock>
          </TraceCollapsibleContent>
        </TraceCollapsible>
        <a href="#rows">
          <TraceLine>
            <TraceIcon>
              <FileGlyph />
            </TraceIcon>
            <TraceTitle>{t("examples.trace.readAppsV4Lib")}</TraceTitle>
            <TraceIcon>
              <ChevronRightGlyph />
            </TraceIcon>
          </TraceLine>
        </a>
        <SheetTrigger>
          <ButtonPrimitive>
            <TraceLine>
              <TraceIcon>
                <FileSearchGlyph />
              </TraceIcon>
              <TraceTitle>{t("examples.exploredFiles")}</TraceTitle>
              <TraceIcon>
                <ChevronRightGlyph />
              </TraceIcon>
            </TraceLine>
          </ButtonPrimitive>
          <Sheet>
            <SheetHeader>
              <SheetTitle>{t("examples.exploredFiles")}</SheetTitle>
              <SheetDescription>
                {t("visitor.filesReadWhilePreparingTheResponse")}
              </SheetDescription>
            </SheetHeader>
            <ul className="flex flex-col gap-2 px-4 font-mono text-xs">
              <li>apps/v4/lib/docs.ts</li>
              <li>apps/v4/lib/components.ts</li>
              <li>apps/v4/next.config.mjs</li>
              <li>apps/v4/package.json</li>
            </ul>
          </Sheet>
        </SheetTrigger>
        <DialogTrigger>
          <ButtonPrimitive>
            <TraceLine>
              <TraceIcon>
                <GlobeGlyph />
              </TraceIcon>
              <TraceTitle>
                {t("examples.trace.searchedWebCacheKeys")}
              </TraceTitle>
              <TraceIcon>
                <ChevronRightGlyph />
              </TraceIcon>
            </TraceLine>
          </ButtonPrimitive>
          <Dialog>
            <DialogHeader>
              <DialogTitle>
                {t("examples.trace.searchedWebCacheKeys")}
              </DialogTitle>
              <DialogDescription>
                {t("visitor.threeResultsWereUsedInThe")}
              </DialogDescription>
            </DialogHeader>
            <ul className="flex flex-col gap-2 text-sm">
              <li>{t("examples.more.m024")}</li>
              <li>{t("examples.more.m025")}</li>
              <li>{t("examples.more.m026")}</li>
            </ul>
          </Dialog>
        </DialogTrigger>
      </Trace>
    </Example>
  )
}

function TraceToolCalls() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.heading.h036")}>
      <Trace className="max-w-md">
        <TraceCollapsible>
          <TraceCollapsibleTrigger>
            <TraceLine status="running">
              <TraceIcon>
                <TerminalGlyph />
              </TraceIcon>
              <TraceTitle>
                {fillMessage(t("examples.trace.runningCommand"), {
                  command: "npm --version",
                })}
              </TraceTitle>
            </TraceLine>
          </TraceCollapsibleTrigger>
          <TraceCollapsibleContent>
            <CodeBlock size="sm">
              <CodeBlockContent wrap className="max-h-64">
                $ npm --version
              </CodeBlockContent>
            </CodeBlock>
          </TraceCollapsibleContent>
        </TraceCollapsible>
        <TraceCollapsible>
          <TraceCollapsibleTrigger>
            <TraceLine>
              <TraceIcon>
                <GlobeGlyph />
              </TraceIcon>
              <TraceTitle>
                {fillMessage(t("examples.chain.searchedWeb"), {
                  query: "app getting started installation",
                })}
              </TraceTitle>
            </TraceLine>
          </TraceCollapsibleTrigger>
          <TraceCollapsibleContent className="flex flex-wrap gap-1.5">
            <Badge variant="secondary">example.com/docs/install</Badge>
            <Badge variant="secondary">example.com/blog/getting-started</Badge>
          </TraceCollapsibleContent>
        </TraceCollapsible>
        <TraceLine>
          <TraceIcon>
            <SearchGlyph />
          </TraceIcon>
          <TraceTitle>
            {t("examples.trace.searchedMinimumReleaseAge")}
          </TraceTitle>
        </TraceLine>
        <TraceCollapsible defaultExpanded>
          <TraceCollapsibleTrigger>
            <TraceLine>
              <TraceIcon>
                <TerminalGlyph />
              </TraceIcon>
              <TraceTitle>{t("examples.ranNode")}</TraceTitle>
            </TraceLine>
          </TraceCollapsibleTrigger>
          <TraceCollapsibleContent>
            <CodeBlock size="sm">
              <CodeBlockContent
                wrap
              >{`$ node --version\nv24.18.0`}</CodeBlockContent>
            </CodeBlock>
          </TraceCollapsibleContent>
        </TraceCollapsible>
        <TraceCollapsible>
          <TraceCollapsibleTrigger>
            <TraceLine status="error">
              <TraceIcon>
                <TerminalGlyph />
              </TraceIcon>
              <TraceTitle>
                {t("examples.trace.failedRunPnpmVersion")}
              </TraceTitle>
            </TraceLine>
          </TraceCollapsibleTrigger>
          <TraceCollapsibleContent>
            <CodeBlock size="sm" variant="destructive">
              <CodeBlockContent wrap className="max-h-64">
                {t("visitor.commandNotFoundPnpm")}
              </CodeBlockContent>
            </CodeBlock>
          </TraceCollapsibleContent>
        </TraceCollapsible>
      </Trace>
    </Example>
  )
}

function createSlowChat(t: (key: string) => string) {
  return createChat()
    .user(t("chatPreview.slow.ask"))
    .assistant(({ writer }) => {
      writer.reasoning(reasoningText(t), { delayMs: 60 })
      writer.sleep(400)
      writer.text(t("chatPreview.slow.reply"))
    })
}

function ThinkingTrace({ text, running }: { text: string; running: boolean }) {
  const { t } = useTranslations()
  const [open, setOpen] = React.useState<boolean>()

  return (
    <TraceCollapsible
      isExpanded={open ?? (running && text.length > 0)}
      onExpandedChange={setOpen}
    >
      <TraceCollapsibleTrigger>
        <TraceLine status={running ? "running" : undefined}>
          <TraceTitle>
            {running
              ? t("chatPreview.slow.thinking")
              : t("chatPreview.slow.thought")}
          </TraceTitle>
        </TraceLine>
      </TraceCollapsibleTrigger>
      <TraceCollapsibleContent className="whitespace-pre-wrap">
        {text}
      </TraceCollapsibleContent>
    </TraceCollapsible>
  )
}

function TraceReasoning() {
  const { locale, t } = useTranslations()
  const script = React.useMemo(() => {
    const chat = createSlowChat(t)
    return {
      chat,
      initialMessages: chat.get(0),
      transport: chat.transport({ delayMs: 20 }),
    }
  }, [t])
  const { messages, sendMessage, setMessages, status } = useChat({
    id: locale,
    messages: script.initialMessages,
    transport: script.transport,
  })
  const nextMessage = script.chat.next(messages)
  const isBusy = status === "submitted" || status === "streaming"

  function handleClick() {
    if (nextMessage) {
      void sendMessage(nextMessage)
      return
    }

    setMessages(script.initialMessages)
  }

  return (
    <Example title={t("ui.reasoningChat.reasoning")}>
      <div className="flex w-full max-w-md flex-col gap-8">
        <TraceCollapsible>
          <TraceCollapsibleTrigger>
            <TraceLine>
              <TraceTitle>{t("examples.item.thoughtSeconds")}</TraceTitle>
            </TraceLine>
          </TraceCollapsibleTrigger>
          <TraceCollapsibleContent className="whitespace-pre-wrap">
            {reasoningText(t)}
          </TraceCollapsibleContent>
        </TraceCollapsible>
        <div className="flex min-h-80 flex-col gap-4 border-t pt-8">
          {messages.map((message) => {
            const live = status === "streaming" && message === messages.at(-1)
            const runs: { trace: boolean; parts: typeof message.parts }[] = []

            for (const part of message.parts) {
              const trace = part.type === "reasoning"

              if (!trace && part.type !== "text") {
                continue
              }

              const last = runs.at(-1)

              if (last?.trace === trace) {
                last.parts.push(part)
              } else {
                runs.push({ trace, parts: [part] })
              }
            }

            return (
              <React.Fragment key={message.id}>
                {runs.map((run, runIndex) =>
                  run.trace ? (
                    <Trace key={runIndex}>
                      {run.parts.map((part, index) =>
                        part.type === "reasoning" ? (
                          <ThinkingTrace
                            key={index}
                            text={part.text}
                            running={live && part.state === "streaming"}
                          />
                        ) : null
                      )}
                    </Trace>
                  ) : (
                    run.parts.map((part, index) =>
                      part.type === "text" ? (
                        <p
                          key={`${runIndex}-${index}`}
                          className={
                            message.role === "user"
                              ? "text-sm font-medium"
                              : "text-sm leading-relaxed"
                          }
                        >
                          {part.text}
                        </p>
                      ) : null
                    )
                  )
                )}
              </React.Fragment>
            )
          })}
          <Button
            variant="outline"
            size="sm"
            className="mt-auto self-start"
            isDisabled={isBusy}
            onPress={handleClick}
          >
            {nextMessage
              ? t("examples.textarea.sendMessage")
              : t("create.reset")}
          </Button>
        </div>
      </div>
    </Example>
  )
}

function TraceChainOfThought() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.heading.h037")}>
      <TraceCollapsible className="max-w-md" defaultExpanded>
        <TraceCollapsibleTrigger>
          <TraceLine status="running">
            <TraceTitle>{t("examples.trace.lookingSlowDeploy")}</TraceTitle>
          </TraceLine>
        </TraceCollapsibleTrigger>
        <TraceCollapsibleContent>
          <Trace>
            <TraceCollapsible>
              <TraceCollapsibleTrigger>
                <TraceLine>
                  <TraceIcon>
                    <SearchGlyph />
                  </TraceIcon>
                  <TraceTitle>
                    {t("examples.trace.searchedCheckoutBuildLog")}
                  </TraceTitle>
                </TraceLine>
              </TraceCollapsibleTrigger>
              <TraceCollapsibleContent className="flex flex-wrap gap-1.5">
                <Badge variant="secondary">vercel.com</Badge>
                <Badge variant="secondary">github.com</Badge>
                <Badge variant="secondary">nextjs.org</Badge>
              </TraceCollapsibleContent>
            </TraceCollapsible>
            <TraceCollapsible defaultExpanded>
              <TraceCollapsibleTrigger>
                <TraceLine>
                  <TraceIcon>
                    <FileGlyph />
                  </TraceIcon>
                  <TraceTitle>
                    {t("examples.trace.readLastTwelveDeploys")}
                  </TraceTitle>
                </TraceLine>
              </TraceCollapsibleTrigger>
              <TraceCollapsibleContent>
                {t("examples.phrase.p021")}
                {t("examples.phrase.p022")}
              </TraceCollapsibleContent>
            </TraceCollapsible>
            <TraceCollapsible>
              <TraceCollapsibleTrigger>
                <TraceLine status="running">
                  <TraceIcon>
                    <SearchGlyph />
                  </TraceIcon>
                  <TraceTitle>
                    {t("examples.trace.searchingCacheKey")}
                  </TraceTitle>
                </TraceLine>
              </TraceCollapsibleTrigger>
              <TraceCollapsibleContent>
                <CodeBlock size="sm">
                  <CodeBlockContent wrap className="max-h-64">
                    {t("visitor.cacheKeyImageOptimization")}
                  </CodeBlockContent>
                </CodeBlock>
              </TraceCollapsibleContent>
            </TraceCollapsible>
          </Trace>
        </TraceCollapsibleContent>
      </TraceCollapsible>
    </Example>
  )
}

function TraceTask() {
  const { t } = useTranslations()
  return (
    <Example title={t("ui.tasks.task")}>
      <TraceCollapsible className="max-w-md" defaultExpanded>
        <TraceCollapsibleTrigger>
          <TraceLine>
            <TraceTitle>{t("examples.task.foundTheProjectFiles")}</TraceTitle>
          </TraceLine>
        </TraceCollapsibleTrigger>
        <TraceCollapsibleContent>
          <Trace>
            <TraceLine>
              <TraceIcon>
                <SearchGlyph />
              </TraceIcon>
              <TraceTitle>{t("examples.task.searchedAppPageTsx")}</TraceTitle>
            </TraceLine>
            <a href="#task">
              <TraceLine>
                <TraceIcon>
                  <FileGlyph />
                </TraceIcon>
                <TraceTitle>{t("examples.task.readAppPageTsx")}</TraceTitle>
                <TraceIcon>
                  <ChevronRightGlyph />
                </TraceIcon>
              </TraceLine>
            </a>
            <TraceLine>
              <TraceIcon>
                <FileSearchGlyph />
              </TraceIcon>
              <TraceTitle>{t("examples.task.scanned52Files")}</TraceTitle>
            </TraceLine>
            <a href="#task">
              <TraceLine>
                <TraceIcon>
                  <FileGlyph />
                </TraceIcon>
                <TraceTitle>{t("examples.task.readAppLayoutTsx")}</TraceTitle>
                <TraceIcon>
                  <ChevronRightGlyph />
                </TraceIcon>
              </TraceLine>
            </a>
          </Trace>
        </TraceCollapsibleContent>
      </TraceCollapsible>
    </Example>
  )
}

const SOURCES = [
  {
    title: "Caching build outputs | example.com",
    href: "https://example.com/docs/caching",
  },
  {
    title: "Image optimization reference | example.com",
    href: "https://example.com/docs/images",
  },
  {
    title: "Deploy hooks and cache keys | example.com",
    href: "https://example.com/docs/deploy-hooks",
  },
]

function TraceSources() {
  const { t } = useTranslations()
  const copyText = useCopy()
  return (
    <Example title={t("ui.sourcesChat.sources")}>
      <TraceCollapsible className="max-w-md" defaultExpanded>
        <TraceCollapsibleTrigger>
          <TraceLine>
            <TraceTitle>
              {fillMessage(t("examples.trace.usedSources"), {
                count: SOURCES.length,
              })}
            </TraceTitle>
          </TraceLine>
        </TraceCollapsibleTrigger>
        <TraceCollapsibleContent>
          <Trace>
            {SOURCES.map((source) => (
              <a
                key={source.href}
                href={source.href}
                target="_blank"
                rel="noreferrer"
              >
                <TraceLine>
                  <TraceIcon>
                    <GlobeGlyph />
                  </TraceIcon>
                  <TraceTitle>
                    {copyText(source.title)}
                    <span className="sr-only">
                      {t("examples.opensInNewTab")}
                    </span>
                  </TraceTitle>
                  <TraceIcon>
                    <ArrowUpRightGlyph />
                  </TraceIcon>
                </TraceLine>
              </a>
            ))}
          </Trace>
        </TraceCollapsibleContent>
      </TraceCollapsible>
    </Example>
  )
}

function TraceTurn() {
  const { t } = useTranslations()
  return (
    <Example
      title={t("examples.heading.h038")}
      containerClassName="md:col-span-2"
    >
      <TraceCollapsible className="max-w-md" defaultExpanded>
        <TraceCollapsibleTrigger>
          <TraceLine status="error">
            <TraceTitle>{t("examples.trace.worked2m4s1")}</TraceTitle>
          </TraceLine>
        </TraceCollapsibleTrigger>
        <TraceCollapsibleContent className="flex flex-col gap-2">
          <Trace>
            <TraceCollapsible>
              <TraceCollapsibleTrigger>
                <TraceLine>
                  <TraceIcon>
                    <BrainGlyph />
                  </TraceIcon>
                  <TraceTitle>{t("examples.item.thoughtSeconds")}</TraceTitle>
                </TraceLine>
              </TraceCollapsibleTrigger>
              <TraceCollapsibleContent className="whitespace-pre-wrap">
                {reasoningText(t)}
              </TraceCollapsibleContent>
            </TraceCollapsible>
            <TraceCollapsible defaultExpanded>
              <TraceCollapsibleTrigger>
                <TraceLine status="error">
                  <TraceIcon>
                    <TerminalGlyph />
                  </TraceIcon>
                  <TraceTitle>{t("examples.tail.t07")}</TraceTitle>
                </TraceLine>
              </TraceCollapsibleTrigger>
              <TraceCollapsibleContent>
                <Trace>
                  <TraceCollapsible>
                    <TraceCollapsibleTrigger>
                      <TraceLine>
                        <TraceIcon>
                          <TerminalGlyph />
                        </TraceIcon>
                        <TraceTitle>{t("examples.ranNode")}</TraceTitle>
                      </TraceLine>
                    </TraceCollapsibleTrigger>
                    <TraceCollapsibleContent>
                      <CodeBlock size="sm">
                        <CodeBlockContent wrap className="max-h-64">
                          v24.18.0
                        </CodeBlockContent>
                      </CodeBlock>
                    </TraceCollapsibleContent>
                  </TraceCollapsible>
                  <TraceLine>
                    <TraceIcon>
                      <TerminalGlyph />
                    </TraceIcon>
                    <TraceTitle>
                      {fillMessage(t("examples.trace.ranCommand"), {
                        command: "mkdir -p dist",
                      })}
                    </TraceTitle>
                  </TraceLine>
                  <TraceCollapsible>
                    <TraceCollapsibleTrigger>
                      <TraceLine status="error">
                        <TraceIcon>
                          <TerminalGlyph />
                        </TraceIcon>
                        <TraceTitle>
                          {t("examples.trace.failedRunPnpmVersion")}
                        </TraceTitle>
                      </TraceLine>
                    </TraceCollapsibleTrigger>
                    <TraceCollapsibleContent>
                      <CodeBlock size="sm" variant="destructive">
                        <CodeBlockContent wrap className="max-h-64">
                          {t("visitor.commandNotFoundPnpm")}
                        </CodeBlockContent>
                      </CodeBlock>
                    </TraceCollapsibleContent>
                  </TraceCollapsible>
                </Trace>
              </TraceCollapsibleContent>
            </TraceCollapsible>
          </Trace>
          <p>{t("examples.trace.nodeInstalledPnpmReading")}</p>
          <Trace>
            <a href="#whole-turn">
              <TraceLine>
                <TraceIcon>
                  <FileGlyph />
                </TraceIcon>
                <TraceTitle>{t("examples.trace.readAppsV4Lib")}</TraceTitle>
                <TraceIcon>
                  <ChevronRightGlyph />
                </TraceIcon>
              </TraceLine>
            </a>
          </Trace>
        </TraceCollapsibleContent>
      </TraceCollapsible>
    </Example>
  )
}

function ChevronRightGlyph() {
  return (
    <IconPlaceholder
      lucide="ChevronRightIcon"
      tabler="IconChevronRight"
      hugeicons="ArrowRight01Icon"
      phosphor="CaretRightIcon"
      remixicon="RiArrowRightSLine"
    />
  )
}

function ArrowUpRightGlyph() {
  return (
    <IconPlaceholder
      lucide="ArrowUpRightIcon"
      tabler="IconArrowUpRight"
      hugeicons="ArrowUpRight01Icon"
      phosphor="ArrowUpRightIcon"
      remixicon="RiArrowRightUpLine"
    />
  )
}

function BrainGlyph() {
  return (
    <IconPlaceholder
      lucide="BrainIcon"
      tabler="IconBrain"
      hugeicons="AiBrainIcon"
      phosphor="BrainIcon"
      remixicon="RiBrainLine"
    />
  )
}

function SearchGlyph() {
  return (
    <IconPlaceholder
      lucide="SearchIcon"
      tabler="IconSearch"
      hugeicons="Search01Icon"
      phosphor="MagnifyingGlassIcon"
      remixicon="RiSearchLine"
    />
  )
}

function FileGlyph() {
  return (
    <IconPlaceholder
      lucide="FileTextIcon"
      tabler="IconFileText"
      hugeicons="File02Icon"
      phosphor="FileTextIcon"
      remixicon="RiFileTextLine"
    />
  )
}

function FileSearchGlyph() {
  return (
    <IconPlaceholder
      lucide="FileSearchIcon"
      tabler="IconFileSearch"
      hugeicons="FileSearchIcon"
      phosphor="FileSearchIcon"
      remixicon="RiFileSearchLine"
    />
  )
}

function TerminalGlyph() {
  return (
    <IconPlaceholder
      lucide="TerminalIcon"
      tabler="IconTerminal"
      hugeicons="ComputerTerminal01Icon"
      phosphor="TerminalIcon"
      remixicon="RiTerminalBoxLine"
    />
  )
}

function SunGlyph() {
  return (
    <IconPlaceholder
      lucide="SunIcon"
      tabler="IconSun"
      hugeicons="Sun03Icon"
      phosphor="SunIcon"
      remixicon="RiSunLine"
    />
  )
}

function BookGlyph() {
  return (
    <IconPlaceholder
      lucide="BookOpenIcon"
      tabler="IconBook"
      hugeicons="BookOpen02Icon"
      phosphor="BookOpenIcon"
      remixicon="RiBookOpenLine"
    />
  )
}

function LinkGlyph() {
  return (
    <IconPlaceholder
      lucide="LinkIcon"
      tabler="IconLink"
      hugeicons="LinkIcon"
      phosphor="LinkIcon"
      remixicon="RiLinksLine"
    />
  )
}

function GlobeGlyph() {
  return (
    <IconPlaceholder
      lucide="GlobeIcon"
      tabler="IconGlobe"
      hugeicons="Globe02Icon"
      phosphor="GlobeIcon"
      remixicon="RiGlobeLine"
    />
  )
}
