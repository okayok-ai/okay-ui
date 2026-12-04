"use client"

import { useMemo } from "react"
import { useChat } from "@ai-sdk/react"
import { ChevronRightIcon, FileTextIcon } from "lucide-react"
import { Button as ButtonPrimitive } from "react-aria-components"

import {
  createToolSheetDemoChat,
  demoCopyForLocale,
  getMessageText,
  type ToolSheetDemoMessage,
} from "@/lib/ai"
import { fillMessage } from "@/lib/i18n/messages"
import { useCopy } from "@/lib/i18n/use-copy"
import { useTranslations } from "@/lib/i18n/use-translations"
import { Bubble, BubbleContent } from "@/styles/aria-rhea/ui/bubble"
import { Button } from "@/styles/aria-rhea/ui/button"
import { CodeBlock, CodeBlockContent } from "@/styles/aria-rhea/ui/code-block"
import { Message, MessageContent } from "@/styles/aria-rhea/ui/message"
import {
  Sheet,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/styles/aria-rhea/ui/sheet"
import {
  Trace,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "@/styles/aria-rhea/ui/trace"

export function ToolSheet() {
  const copyText = useCopy()
  const { t, locale } = useTranslations()
  const copy = useMemo(() => demoCopyForLocale(locale), [locale])
  const chat = useMemo(() => createToolSheetDemoChat(copy), [copy])
  const initialMessages = useMemo(() => chat.get(0), [chat])
  const transport = useMemo(() => chat.transport({ delayMs: 20 }), [chat])
  const { messages, sendMessage, setMessages, status } = useChat({
    id: locale,
    messages: initialMessages,
    transport,
  })
  const nextMessage = chat.next(messages)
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

        return (
          <Message key={message.id}>
            <MessageContent className="gap-4">
              {message.parts.map((part, index) => {
                if (part.type === "text") {
                  return <p key={index}>{copyText(part.text)}</p>
                }

                if (part.type !== "tool-readFile") {
                  return null
                }

                if (part.state !== "output-available") {
                  const running =
                    streaming &&
                    (part.state === "input-streaming" ||
                      part.state === "input-available")

                  return (
                    <Trace key={part.toolCallId}>
                      <TraceLine status={running ? "running" : "error"}>
                        <TraceIcon>
                          <FileTextIcon />
                        </TraceIcon>
                        <TraceTitle>
                          {running
                            ? fillMessage(t("examples.tool.readingPath"), {
                                path: part.input?.path ?? "",
                              })
                            : fillMessage(t("examples.tool.failedReadPath"), {
                                path: part.input?.path ?? "",
                              })}
                        </TraceTitle>
                      </TraceLine>
                    </Trace>
                  )
                }

                return (
                  <Trace key={part.toolCallId}>
                    <SheetTrigger>
                      <ButtonPrimitive>
                        <TraceLine>
                          <TraceIcon>
                            <FileTextIcon />
                          </TraceIcon>
                          <TraceTitle>
                            {fillMessage(t("examples.tool.readPath"), {
                              path: part.output.path,
                            })}
                          </TraceTitle>
                          <TraceIcon>
                            <ChevronRightIcon />
                          </TraceIcon>
                        </TraceLine>
                      </ButtonPrimitive>
                      <Sheet>
                        <SheetHeader>
                          <SheetTitle className="font-mono">
                            {part.output.path}
                          </SheetTitle>
                          <SheetDescription>
                            {fillMessage(t("examples.tool.lineCount"), {
                              count: part.output.content.split("\n").length,
                            })}
                          </SheetDescription>
                        </SheetHeader>
                        <CodeBlock className="mx-6 mb-6 w-auto">
                          <CodeBlockContent lineNumbers>
                            {part.output.content}
                          </CodeBlockContent>
                        </CodeBlock>
                      </Sheet>
                    </SheetTrigger>
                  </Trace>
                )
              })}
            </MessageContent>
          </Message>
        )
      })}
      {!busy && (
        <Button
          variant="outline"
          size="sm"
          className="mt-auto self-start"
          onPress={() =>
            nextMessage
              ? sendMessage(nextMessage)
              : setMessages(initialMessages)
          }
        >
          {nextMessage ? t("examples.textarea.sendMessage") : t("create.reset")}
        </Button>
      )}
    </div>
  )
}
