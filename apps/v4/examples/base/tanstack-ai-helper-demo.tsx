"use client"

import { useMemo } from "react"
import type { UIMessage } from "@tanstack/ai-client"
import { useChat } from "@tanstack/ai-react"
import {
  ArrowUpIcon,
  GlobeIcon,
  ImageIcon,
  MessageCircleDashedIcon,
  PaperclipIcon,
  PlusIcon,
  RotateCwIcon,
  TelescopeIcon,
} from "lucide-react"

import { createTanStackHelperDemoChat, demoCopyForLocale } from "@/lib/ai"
import { useTranslations } from "@/lib/i18n/use-translations"
import { MessageAnimated } from "@/components/message-animated"
import { Button } from "@/styles/base-rhea/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/styles/base-rhea/ui/card"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/styles/base-rhea/ui/dropdown-menu"
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/styles/base-rhea/ui/empty"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupTextarea,
} from "@/styles/base-rhea/ui/input-group"
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@/styles/base-rhea/ui/message-scroller"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/styles/base-rhea/ui/tooltip"

function getMessageText(message: UIMessage) {
  return message.parts
    .map((part) => (part.type === "text" ? part.content : ""))
    .join("")
}

export function TanStackAiHelperDemo() {
  const { locale } = useTranslations()

  return <TanStackAiHelperDemoContent key={locale} />
}

function TanStackAiHelperDemoContent() {
  const { t, locale } = useTranslations()
  const chat = useMemo(
    () => createTanStackHelperDemoChat(demoCopyForLocale(locale)),
    [locale]
  )
  const initialMessages = chat.get(0)
  const connection = chat.transport({ delayMs: 20 })

  const { messages, append, status, setMessages } = useChat({
    initialMessages,
    connection,
  })
  const nextMessage = chat.next(messages)
  const nextMessageText = nextMessage ? getMessageText(nextMessage) : null
  const isBusy = status === "submitted" || status === "streaming"

  return (
    <MessageScrollerProvider>
      <div className="relative flex flex-col gap-4">
        <Card className="mx-auto h-140 w-full max-w-sm gap-0">
          <CardHeader className="gap-1 border-b">
            <CardTitle>{t("examples.shared.newChat")}</CardTitle>
            <CardDescription>{t("examples.helpToday")}</CardDescription>
            <CardAction>
              <Tooltip>
                <TooltipTrigger
                  render={
                    <Button
                      variant="outline"
                      size="icon"
                      aria-label={t("examples.shared.resetConversation")}
                      onClick={() => setMessages(initialMessages)}
                      disabled={isBusy}
                    />
                  }
                >
                  <RotateCwIcon />
                </TooltipTrigger>
                <TooltipContent>
                  <p>{t("create.reset")}</p>
                </TooltipContent>
              </Tooltip>
            </CardAction>
          </CardHeader>
          <CardContent className="flex-1 overflow-hidden p-0">
            {messages.length === 0 ? (
              <Empty className="h-full">
                <EmptyHeader>
                  <EmptyMedia variant="icon">
                    <MessageCircleDashedIcon />
                  </EmptyMedia>
                  <EmptyTitle>{t("examples.shared.morningShadcn")}</EmptyTitle>
                  <EmptyDescription>
                    {t("homeCards.chatEmpty")}
                  </EmptyDescription>
                </EmptyHeader>
              </Empty>
            ) : (
              <MessageScroller>
                <MessageScrollerViewport>
                  <MessageScrollerContent
                    aria-busy={isBusy}
                    className="p-(--card-spacing)"
                  >
                    {messages.map((message) => (
                      <MessageAnimated
                        key={message.id}
                        message={message}
                        scrollAnchor={message.role === "user"}
                      />
                    ))}
                  </MessageScrollerContent>
                </MessageScrollerViewport>
                <MessageScrollerButton />
              </MessageScroller>
            )}
          </CardContent>
          <CardFooter className="flex-col gap-2">
            <form
              onSubmit={(event) => {
                event.preventDefault()
                if (!nextMessage || isBusy) {
                  return
                }
                void append(nextMessage)
              }}
              className="w-full"
            >
              <InputGroup>
                <InputGroupTextarea
                  aria-label={t("examples.shared.nextPredefinedMessage")}
                  className="h-14 min-h-14 overflow-hidden px-3 py-2.5 opacity-60 data-[status=ready]:opacity-100"
                  data-status={status}
                  placeholder={t("homeCards.noMessagesQueued")}
                  value={nextMessageText ?? ""}
                  readOnly
                />
                <InputGroupAddon align="block-end" className="pt-1">
                  <DropdownMenu>
                    <DropdownMenuTrigger
                      render={
                        <InputGroupButton
                          aria-label={t("examples.shared.addFiles")}
                          type="button"
                          size="icon-sm"
                          variant="outline"
                        />
                      }
                    >
                      <PlusIcon />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent
                      align="start"
                      side="top"
                      className="w-44"
                    >
                      <DropdownMenuItem>
                        <PaperclipIcon />
                        {t("homeCards.addPhotos")}
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem>
                        <ImageIcon />
                        {t("homeCards.createImage")}
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <TelescopeIcon />
                        {t("homeCards.deepResearch")}
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <GlobeIcon />
                        {t("homeCards.webSearch")}
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                  <InputGroupButton
                    type="submit"
                    variant="default"
                    size="icon-sm"
                    disabled={!nextMessage || isBusy}
                    className="ml-auto"
                  >
                    <ArrowUpIcon />
                    <span className="sr-only">{t("examples.send")}</span>
                  </InputGroupButton>
                </InputGroupAddon>
              </InputGroup>
            </form>
          </CardFooter>
        </Card>
        <div className="px-0.5 text-center text-xs text-muted-foreground">
          {t("homeCards.demoReadOnly")}
        </div>
      </div>
    </MessageScrollerProvider>
  )
}
