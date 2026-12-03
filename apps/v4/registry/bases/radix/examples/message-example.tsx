"use client"

import { useTranslations } from "@/lib/i18n/use-translations"

import type { UIMessage } from "ai"

import { createChat } from "@/lib/ai"
import { type MessagePartRenderProps } from "@/components/message-parts"
import {
  Example,
  ExampleWrapper,
} from "@/registry/bases/radix/components/example"
import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentGroup,
  AttachmentMedia,
  AttachmentTitle,
} from "@/registry/bases/radix/ui/attachment"
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/registry/bases/radix/ui/avatar"
import {
  Bubble,
  BubbleContent,
  BubbleGroup,
  BubbleReactions,
} from "@/registry/bases/radix/ui/bubble"
import { Button } from "@/registry/bases/radix/ui/button"
import {
  Marker,
  MarkerContent,
  MarkerIcon,
} from "@/registry/bases/radix/ui/marker"
import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageFooter,
  MessageGroup,
  MessageHeader,
} from "@/registry/bases/radix/ui/message"
import { Spinner } from "@/registry/bases/radix/ui/spinner"
import { IconPlaceholder } from "@/app/(create)/components/icon-placeholder"

type MessagePartsData = {
  deployment: {
    status: "healthy" | "degraded"
    region: string
    latency: number
  }
}

type MessagePartsTools = {
  getDeploymentHealth: {
    input: {
      project: string
      region: string
    }
    output: {
      status: "healthy" | "degraded"
      p95: number
      errors: number
      recommendation: string
    }
  }
}

type MessagePartsMessage = UIMessage<
  unknown,
  MessagePartsData,
  MessagePartsTools
>

const messagePartsChat = createChat<MessagePartsMessage>()
  .user("Can you review this screenshot and check the deployment?", {
    files: [
      {
        mediaType: "image/jpeg",
        filename: "checkout-error.jpg",
        url: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&auto=format&fit=crop&q=80",
      },
    ],
  })
  .assistant(({ writer }) => {
    writer.reasoning(
      "The user included an image and asked for deployment status, so I should inspect the screenshot context and call the deployment health tool before answering."
    )

    const deployment = writer.tool("getDeploymentHealth", {
      title: "Checking deployment health",
      input: {
        project: "checkout",
        region: "iad1",
      },
    })

    deployment.output({
      status: "healthy",
      p95: 186,
      errors: 2,
      recommendation: "Keep the deployment live and monitor error rate.",
    })

    writer.data({
      type: "data-deployment",
      id: "deployment-health",
      data: {
        status: "healthy",
        region: "iad1",
        latency: 186,
      },
    })
    writer.text(
      "The deployment looks healthy. P95 latency is **186ms** with **2 recent errors**, so I would keep it live and monitor error rate for the next 15 minutes."
    )
    writer.sourceUrl({
      sourceId: "source-deployment-docs",
      title: "Deployment health checks",
      url: "https://vercel.com/docs/deployments",
    })
    writer.sourceDocument({
      sourceId: "source-runbook",
      title: "Checkout release runbook",
      filename: "checkout-release-runbook.md",
      mediaType: "text/markdown",
    })
  })

const messagePartsMessages = messagePartsChat.get()

type MessagePartsPart = MessagePartsMessage["parts"][number]

export default function MessageExample() {
  return (
    <ExampleWrapper>
      <MessageDefault />
      <MessageWithAvatar />
      <MessageGroupExample />
      <MessageGroupChat />
      <MessageHeaderFooter />
      <MessageActions />
      <MessageAttachment />
      <MessageAttachmentGroup />
    </ExampleWrapper>
  )
}

function MessageTextPart({
  part,
  message,
}: MessagePartRenderProps<MessagePartsPart, MessagePartsMessage>) {
  if (part.type !== "text") {
    return null
  }

  return (
    <Bubble
      align={message.role === "user" ? "end" : "start"}
      variant={message.role === "user" ? "default" : "ghost"}
    >
      <BubbleContent>
        <span className="whitespace-pre-wrap">{part.text}</span>
      </BubbleContent>
    </Bubble>
  )
}

function MessageDefault() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.message")}>
      <div className="flex w-full max-w-md min-w-0 flex-col gap-10">
        <Message align="end">
          <MessageContent>
            <Bubble>
              <BubbleContent>{t("examples.message.deployingProdRealQuick")}</BubbleContent>
            </Bubble>
          </MessageContent>
        </Message>
        <Message>
          <MessageContent>
            <Bubble variant="muted">
              <BubbleContent>{t("examples.more.m055")}</BubbleContent>
            </Bubble>
          </MessageContent>
        </Message>
        <Message align="end">
          <MessageContent>
            <Bubble>
              <BubbleContent>{t("examples.more.m056")}</BubbleContent>
            </Bubble>
          </MessageContent>
        </Message>
        <Message>
          <MessageContent>
            <BubbleGroup>
              <Bubble variant="muted">
                <BubbleContent>
                  It&apos;s always a one-line change 😭. Make sure to run the
                  tests this time.
                </BubbleContent>
              </Bubble>
              <Bubble variant="muted">
                <BubbleContent>{t("examples.more.m057")}</BubbleContent>
              </Bubble>
            </BubbleGroup>
          </MessageContent>
        </Message>
      </div>
    </Example>
  )
}

function MessageWithAvatar() {
  const { t } = useTranslations()

  return (
    <Example title={t("examples.section.s029")}>
      <div className="flex w-full max-w-md flex-col gap-10">
        <Message>
          <MessageAvatar>
            <Avatar>
              <AvatarImage
                src="https://github.com/shadcn.png"
                alt="@shadcn"
                className="grayscale"
              />
              <AvatarFallback>CN</AvatarFallback>
            </Avatar>
          </MessageAvatar>
          <MessageContent>
            <Bubble variant="muted">
              <BubbleContent>{t("examples.item.somethingWrong")}</BubbleContent>
            </Bubble>
          </MessageContent>
        </Message>
        <Message>
          <MessageAvatar>
            <Avatar>
              <AvatarImage
                src="https://github.com/evilrabbit.png"
                alt="@evilrabbit"
              />
              <AvatarFallback>ER</AvatarFallback>
            </Avatar>
          </MessageAvatar>
          <MessageContent>
            <Bubble variant="muted">
              <BubbleContent>
                I checked the latest deployment and found the build failed
                during dependency installation.
              </BubbleContent>
            </Bubble>
          </MessageContent>
        </Message>
        <Message align="end">
          <MessageAvatar>
            <Avatar>
              <AvatarImage
                src="https://github.com/evilrabbit.png"
                alt="@evilrabbit"
              />
              <AvatarFallback>ER</AvatarFallback>
            </Avatar>
          </MessageAvatar>
          <MessageContent>
            <Bubble variant="muted">
              <BubbleContent>{t("examples.item.somethingWrong")}</BubbleContent>
            </Bubble>
          </MessageContent>
        </Message>
        <Message>
          <MessageAvatar>
            <Avatar>
              <AvatarImage
                src="https://avatar.vercel.sh/shadcn"
                alt="@shadcn"
              />
              <AvatarFallback>CN</AvatarFallback>
            </Avatar>
          </MessageAvatar>
          <MessageContent>
            <Bubble variant="muted">
              <BubbleContent className="space-y-2">
                <div>
                  I checked the latest deployment and found the build failed
                  during dependency installation.
                </div>
                <div>{t("examples.more.m058")}</div>
              </BubbleContent>
            </Bubble>
          </MessageContent>
        </Message>
        <Message>
          <MessageAvatar>
            <Avatar>
              <AvatarFallback>CN</AvatarFallback>
            </Avatar>
          </MessageAvatar>
          <MessageContent>
            <Bubble variant="destructive">
              <BubbleContent>{t("examples.item.somethingWrong")}</BubbleContent>
            </Bubble>
          </MessageContent>
        </Message>
      </div>
    </Example>
  )
}

function MessageGroupExample() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.section.s022")}>
      <div className="flex w-full max-w-md flex-col gap-10">
        <MessageGroup>
          <Message>
            <MessageContent>
              <Bubble variant="muted">
                <BubbleContent>{t("examples.message.checkedTheRegistryAddresses")}</BubbleContent>
              </Bubble>
            </MessageContent>
          </Message>
          <Message>
            <MessageContent>
              <Bubble variant="muted">
                <BubbleContent>
                  {t("visitor.theComponentAndExampleJsonNow")}
                </BubbleContent>
              </Bubble>
            </MessageContent>
          </Message>
        </MessageGroup>
        <MessageGroup>
          <Message align="end">
            <MessageContent>
              <Bubble variant="muted">
                <BubbleContent>{t("examples.message.checkedTheRegistryAddresses")}</BubbleContent>
              </Bubble>
            </MessageContent>
          </Message>
          <Message align="end">
            <MessageContent>
              <Bubble variant="muted">
                <BubbleContent>
                  {t("visitor.theComponentAndExampleJsonNow")}
                </BubbleContent>
              </Bubble>
            </MessageContent>
          </Message>
        </MessageGroup>
        <MessageGroup>
          <Message align="end">
            <MessageAvatar />
            <MessageContent>
              <Bubble variant="muted">
                <BubbleContent>{t("examples.message.checkedTheRegistryAddresses")}</BubbleContent>
              </Bubble>
            </MessageContent>
          </Message>
          <Message align="end">
            <MessageAvatar>
              <Avatar>
                <AvatarImage
                  src="https://avatar.vercel.sh/shadcn"
                  alt="@shadcn"
                />
                <AvatarFallback>CN</AvatarFallback>
              </Avatar>
            </MessageAvatar>
            <MessageContent>
              <Bubble variant="muted">
                <BubbleContent>
                  {t("visitor.theComponentAndExampleJsonNow")}
                </BubbleContent>
              </Bubble>
            </MessageContent>
          </Message>
        </MessageGroup>
        <MessageGroup>
          <Message>
            <MessageAvatar />
            <MessageContent>
              <Bubble variant="muted">
                <BubbleContent>{t("examples.message.checkedTheRegistryAddresses")}</BubbleContent>
              </Bubble>
            </MessageContent>
          </Message>
          <Message>
            <MessageAvatar>
              <Avatar>
                <AvatarImage
                  src="https://avatar.vercel.sh/shadcn"
                  alt="@shadcn"
                />
                <AvatarFallback>CN</AvatarFallback>
              </Avatar>
            </MessageAvatar>
            <MessageContent>
              <Bubble variant="muted">
                <BubbleContent>
                  {t("visitor.theComponentAndExampleJsonNow")}
                </BubbleContent>
              </Bubble>
            </MessageContent>
          </Message>
        </MessageGroup>
      </div>
    </Example>
  )
}

function MessageGroupChat() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.messageScroller.groupChat")}>
      <div className="flex w-full max-w-md flex-col gap-10">
        <Message align="end">
          <MessageContent>
            <Bubble variant="tinted">
              <BubbleContent>
                {t("examples.phrase.p037")}
              </BubbleContent>
            </Bubble>
          </MessageContent>
        </Message>
        <MessageGroup>
          <Message>
            <MessageAvatar />
            <MessageContent>
              <Bubble variant="muted">
                <BubbleContent>{t("examples.more.m059")}</BubbleContent>
              </Bubble>
            </MessageContent>
          </Message>
          <Message>
            <MessageAvatar>
              <Avatar>
                <AvatarImage
                  src="https://github.com/evilrabbit.png"
                  alt="@evilrabbit"
                />
                <AvatarFallback>ER</AvatarFallback>
              </Avatar>
            </MessageAvatar>
            <MessageContent>
              <Bubble variant="muted">
                <BubbleContent>{t("examples.more.m060")}</BubbleContent>
              </Bubble>
            </MessageContent>
          </Message>
        </MessageGroup>
        <Message align="end">
          <MessageContent>
            <Bubble variant="tinted">
              <BubbleContent>
                <span className="font-medium">@eve</span> can you check?
              </BubbleContent>
            </Bubble>
          </MessageContent>
        </Message>
        <Message>
          <Marker role="status">
            <MarkerIcon>
              <Spinner />
            </MarkerIcon>
            <MarkerContent>{t("examples.more.m061")}</MarkerContent>
          </Marker>
        </Message>
        <Message>
          <MessageContent>
            <MessageHeader>Eve</MessageHeader>
            <Bubble variant="ghost">
              <BubbleContent>
                <span className="whitespace-pre-wrap">
                  {`I found the following error in the logs:

- Error: No users found
- Stack trace:
  - at src/users/services/user-service.ts:123
  - at src/users/services/get-user.ts:230

Can you check if the users are being created?`}
                </span>
              </BubbleContent>
            </Bubble>
          </MessageContent>
        </Message>
      </div>
    </Example>
  )
}

function MessageHeaderFooter() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.heading.h089")}>
      <div className="flex w-full max-w-md flex-col gap-12">
        <Message align="end">
          <MessageContent>
            <MessageHeader className="justify-end">You</MessageHeader>
            <Bubble>
              <BubbleContent>
                {t("examples.phrase.p038")}
              </BubbleContent>
            </Bubble>
            <MessageFooter className="gap-2">
              <span>{t("examples.message.delivered")}</span>
              <Button variant="ghost" size="xs">
                {t("create.undo")}
              </Button>
            </MessageFooter>
          </MessageContent>
        </Message>
        <Message align="start">
          <MessageContent>
            <MessageHeader>
              <span>Olivia</span>
              <span className="ml-auto font-normal">1m ago</span>
            </MessageHeader>
            <Bubble variant="muted">
              <BubbleContent>
                I checked the logs. The retry finished and the missing invoices
                are included now.
              </BubbleContent>
              <BubbleReactions>
                <Button variant="ghost" size="xs">
                  Thanks
                </Button>
              </BubbleReactions>
            </Bubble>
            <MessageFooter className="gap-2">
              <span>{t("examples.more.m062")}</span>
              <Button variant="ghost" size="xs">
                {t("common.copy")}
              </Button>
            </MessageFooter>
          </MessageContent>
        </Message>
        <Message align="end">
          <MessageContent>
            <MessageHeader>Marina</MessageHeader>
            <Bubble variant="outline">
              <BubbleContent>
                I drafted the reply with the exact filter path and a link to the
                export history.
              </BubbleContent>
            </Bubble>
            <MessageFooter className="gap-2">
              <span>{t("examples.more.m063")}</span>
              <Button variant="outline" size="xs">
                {t("visitor.review")}
              </Button>
              <Button size="xs">{t("examples.send")}</Button>
            </MessageFooter>
          </MessageContent>
        </Message>
        <Message align="start">
          <MessageContent>
            <MessageHeader>{t("examples.more.m064")}</MessageHeader>
            <Bubble variant="ghost">
              <BubbleContent>
                Ghost messages keep long-form assistant notes aligned with the
                surrounding text instead of adding a frame.
              </BubbleContent>
            </Bubble>
            <MessageFooter className="gap-2">
              <span>{t("examples.more.m065")}</span>
              <Button variant="ghost" size="xs">
                Pin
              </Button>
            </MessageFooter>
          </MessageContent>
        </Message>
        <Message align="end">
          <MessageContent>
            <MessageHeader className="justify-end">
              {t("examples.phrase.p039")}
            </MessageHeader>
            <Bubble variant="destructive">
              <BubbleContent>
                The old export link expires in 10 minutes. Regenerate before
                sending this transcript externally.
              </BubbleContent>
            </Bubble>
            <MessageFooter className="gap-2">
              <span>{t("examples.more.m066")}</span>
              <Button variant="destructive" size="xs">
                Regenerate
              </Button>
            </MessageFooter>
          </MessageContent>
        </Message>
      </div>
    </Example>
  )
}

function MessageAttachment() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.heading.h090")}>
      <div className="flex w-full max-w-sm flex-col gap-8">
        <Message align="end">
          <MessageContent>
            <Attachment orientation="vertical">
              <AttachmentMedia variant="image">
                <img
                  src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=900&auto=format&fit=crop&q=80"
                  alt="Workspace"
                />
              </AttachmentMedia>
            </Attachment>
            <Bubble>
              <BubbleContent>
                Here&apos;s the image. Can you add it to the PDF? Use it for the
                cover page.
              </BubbleContent>
            </Bubble>
          </MessageContent>
        </Message>
        <Message>
          <MessageContent>
            <Bubble variant="muted">
              <BubbleContent>
                Done. Here&apos;s the PDF with the image added as the cover
                page.
              </BubbleContent>
            </Bubble>
            <Attachment>
              <AttachmentMedia>
                <IconPlaceholder
                  lucide="FileTextIcon"
                  tabler="IconFileText"
                  hugeicons="FileIcon"
                  phosphor="FileTextIcon"
                  remixicon="RiFileTextLine"
                />
              </AttachmentMedia>
              <AttachmentContent>
                <AttachmentTitle>sales-dashboard.pdf</AttachmentTitle>
                <AttachmentDescription>PDF · 2.4 MB</AttachmentDescription>
              </AttachmentContent>
              <AttachmentActions>
                <AttachmentAction
                  type="button"
                  title={t("examples.download")}
                  aria-label={t("examples.download")}
                  size="icon-sm"
                  variant="secondary"
                >
                  <IconPlaceholder
                    lucide="DownloadIcon"
                    tabler="IconDownload"
                    hugeicons="Download01Icon"
                    phosphor="DownloadIcon"
                    remixicon="RiDownloadLine"
                  />
                </AttachmentAction>
              </AttachmentActions>
            </Attachment>
          </MessageContent>
        </Message>
        <Message align="end">
          <MessageContent>
            <Bubble>
              <BubbleContent>{t("examples.message.thanksLooksGood")}</BubbleContent>
            </Bubble>
          </MessageContent>
        </Message>
      </div>
    </Example>
  )
}

function MessageAttachmentGroup() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.heading.h091")}>
      <div className="flex w-full max-w-sm flex-col gap-8">
        <Message align="end">
          <MessageContent>
            <AttachmentGroup className="w-[80%]">
              <Attachment orientation="vertical">
                <AttachmentMedia variant="image">
                  <img
                    src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=900&auto=format&fit=crop&q=80"
                    alt="Workspace"
                  />
                </AttachmentMedia>
              </Attachment>
              <Attachment orientation="vertical">
                <AttachmentMedia variant="image">
                  <img
                    src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=900&auto=format&fit=crop&q=80"
                    alt="Desk"
                  />
                </AttachmentMedia>
              </Attachment>
              <Attachment orientation="vertical">
                <AttachmentMedia variant="image">
                  <img
                    src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=900&auto=format&fit=crop&q=80"
                    alt="Office"
                  />
                </AttachmentMedia>
              </Attachment>
            </AttachmentGroup>
            <Bubble>
              <BubbleContent>
                {t("examples.phrase.p040")}
              </BubbleContent>
            </Bubble>
          </MessageContent>
        </Message>
        <Message>
          <MessageContent>
            <Bubble variant="muted">
              <BubbleContent>
                {t("examples.phrase.p041")}
              </BubbleContent>
            </Bubble>
            <AttachmentGroup className="w-full">
              <Attachment className="w-64">
                <AttachmentMedia>
                  <IconPlaceholder
                    lucide="FileTextIcon"
                    tabler="IconFileText"
                    hugeicons="FileIcon"
                    phosphor="FileTextIcon"
                    remixicon="RiFileTextLine"
                  />
                </AttachmentMedia>
                <AttachmentContent>
                  <AttachmentTitle>brand-deck.pdf</AttachmentTitle>
                  <AttachmentDescription>PDF · 3.1 MB</AttachmentDescription>
                </AttachmentContent>
                <AttachmentActions>
                  <AttachmentAction
                    type="button"
                    title={t("examples.download")}
                    aria-label={t("examples.aria.a065")}
                    size="icon-sm"
                    variant="secondary"
                  >
                    <IconPlaceholder
                      lucide="DownloadIcon"
                      tabler="IconDownload"
                      hugeicons="Download01Icon"
                      phosphor="DownloadIcon"
                      remixicon="RiDownloadLine"
                    />
                  </AttachmentAction>
                </AttachmentActions>
              </Attachment>
              <Attachment className="w-64">
                <AttachmentMedia>
                  <IconPlaceholder
                    lucide="PresentationIcon"
                    tabler="IconPresentation"
                    hugeicons="Presentation01Icon"
                    phosphor="PresentationIcon"
                    remixicon="RiSlideshowLine"
                  />
                </AttachmentMedia>
                <AttachmentContent>
                  <AttachmentTitle>brand-deck.key</AttachmentTitle>
                  <AttachmentDescription>Keynote · 9 MB</AttachmentDescription>
                </AttachmentContent>
                <AttachmentActions>
                  <AttachmentAction
                    type="button"
                    title={t("examples.download")}
                    aria-label={t("examples.aria.a064")}
                    size="icon-sm"
                    variant="secondary"
                  >
                    <IconPlaceholder
                      lucide="DownloadIcon"
                      tabler="IconDownload"
                      hugeicons="Download01Icon"
                      phosphor="DownloadIcon"
                      remixicon="RiDownloadLine"
                    />
                  </AttachmentAction>
                </AttachmentActions>
              </Attachment>
              <Attachment className="w-64">
                <AttachmentMedia>
                  <IconPlaceholder
                    lucide="FileArchiveIcon"
                    tabler="IconFileZip"
                    hugeicons="File01Icon"
                    phosphor="FileZipIcon"
                    remixicon="RiFileZipLine"
                  />
                </AttachmentMedia>
                <AttachmentContent>
                  <AttachmentTitle>brand-assets.zip</AttachmentTitle>
                  <AttachmentDescription>ZIP · 4.2 MB</AttachmentDescription>
                </AttachmentContent>
                <AttachmentActions>
                  <AttachmentAction
                    type="button"
                    title={t("examples.download")}
                    aria-label={t("examples.aria.a063")}
                    size="icon-sm"
                    variant="secondary"
                  >
                    <IconPlaceholder
                      lucide="DownloadIcon"
                      tabler="IconDownload"
                      hugeicons="Download01Icon"
                      phosphor="DownloadIcon"
                      remixicon="RiDownloadLine"
                    />
                  </AttachmentAction>
                </AttachmentActions>
              </Attachment>
            </AttachmentGroup>
          </MessageContent>
        </Message>
      </div>
    </Example>
  )
}

function MessageActions() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.actions")}>
      <div className="flex w-full max-w-md flex-col gap-10">
        <Message align="end">
          <MessageContent>
            <Bubble>
              <BubbleContent>
                {t("examples.phrase.p042")}
              </BubbleContent>
            </Bubble>
            <MessageFooter>
              <Button
                variant="ghost"
                size="icon"
                aria-label={t("common.copy")}
                title={t("common.copy")}
              >
                <IconPlaceholder
                  lucide="CopyIcon"
                  tabler="IconCopy"
                  hugeicons="Copy01Icon"
                  phosphor="CopyIcon"
                  remixicon="RiFileCopyLine"
                />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                aria-label={t("examples.retry")}
                title={t("examples.retry")}
              >
                <IconPlaceholder
                  lucide="RefreshCcwIcon"
                  tabler="IconRefresh"
                  hugeicons="ReloadIcon"
                  phosphor="ArrowClockwiseIcon"
                  remixicon="RiRefreshLine"
                />
              </Button>
            </MessageFooter>
          </MessageContent>
        </Message>
        <Message>
          <MessageAvatar>
            <Avatar>
              <AvatarImage
                src="https://github.com/evilrabbit.png"
                alt="@evilrabbit"
              />
              <AvatarFallback>ER</AvatarFallback>
            </Avatar>
          </MessageAvatar>
          <MessageContent>
            <Bubble variant="muted">
              <BubbleContent>
                The install failure is coming from the workspace package. I can
                open the exact log line or retry the deployment.
              </BubbleContent>
            </Bubble>
            <MessageFooter>
              <Button
                variant="ghost"
                size="icon"
                aria-label={t("common.copy")}
                title={t("common.copy")}
              >
                <IconPlaceholder
                  lucide="CopyIcon"
                  tabler="IconCopy"
                  hugeicons="Copy01Icon"
                  phosphor="CopyIcon"
                  remixicon="RiFileCopyLine"
                />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                aria-label={t("examples.aria.a015")}
                title={t("examples.heading.h199")}
              >
                <IconPlaceholder
                  lucide="ThumbsUpIcon"
                  tabler="IconThumbUp"
                  hugeicons="ThumbsUpIcon"
                  phosphor="ThumbsUpIcon"
                  remixicon="RiThumbUpLine"
                />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                aria-label={t("examples.aria.a014")}
                title={t("examples.heading.h200")}
              >
                <IconPlaceholder
                  lucide="ThumbsDownIcon"
                  tabler="IconThumbDown"
                  hugeicons="ThumbsDownIcon"
                  phosphor="ThumbsDownIcon"
                  remixicon="RiThumbDownLine"
                />
              </Button>
            </MessageFooter>
          </MessageContent>
        </Message>
        <Message align="end">
          <MessageContent>
            <Bubble>
              <BubbleContent>
                {t("examples.phrase.p043")}
              </BubbleContent>
            </Bubble>
            <MessageFooter className="gap-2">
              <span className="font-normal text-destructive">
                {t("examples.message.failedToSend")}
              </span>
              <Button variant="secondary" size="xs">
                {t("examples.retry")}
              </Button>
            </MessageFooter>
          </MessageContent>
        </Message>
      </div>
    </Example>
  )
}
