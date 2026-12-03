"use client"

import { useTranslations } from "@/lib/i18n/use-translations"

import * as React from "react"
import { toast } from "sonner"

import {
  Example,
  ExampleWrapper,
} from "@/registry/bases/aria/components/example"
import {
  Bubble,
  BubbleContent,
  BubbleGroup,
  BubbleReactions,
} from "@/registry/bases/aria/ui/bubble"
import { Button } from "@/registry/bases/aria/ui/button"
import { Collapsible } from "@/registry/bases/aria/ui/collapsible"
import { Marker, MarkerContent } from "@/registry/bases/aria/ui/marker"
import { IconPlaceholder } from "@/app/(create)/components/icon-placeholder"

export default function BubbleExample() {
  return (
    <ExampleWrapper>
      <BubbleSizes />
      <BubbleVariants />
      <BubbleAlignment />
      <BubbleGrouped />
      <BubbleCollapsible />
      <BubbleButtonLinks />
      <BubbleWithReactions />
      <BubbleReactionsButtons />
    </ExampleWrapper>
  )
}

function BubbleVariants() {
  const { t } = useTranslations()

  return (
    <Example title={t("examples.section.s030")}>
      <div className="flex w-full max-w-md flex-col gap-8">
        <Bubble>
          <BubbleContent>
            Default bubbles use the primary color for the active user side of a
            chat.
          </BubbleContent>
        </Bubble>
        <Bubble variant="secondary">
          <BubbleContent>
            Secondary bubbles are the standard neutral surface for assistant and
            conversation content.
          </BubbleContent>
        </Bubble>
        <Bubble variant="muted">
          <BubbleContent>
            Muted bubbles lower the emphasis for quiet system notes or for
            displaying supporting content.
          </BubbleContent>
        </Bubble>
        <Bubble variant="tinted" align="end">
          <BubbleContent>
            Tinted bubbles use a softer primary tint when primary fill is too
            strong.
          </BubbleContent>
        </Bubble>
        <Bubble variant="outline">
          <BubbleContent>
            Outline bubbles can be used to frame message content and give it a
            border.
          </BubbleContent>
        </Bubble>
        <Bubble variant="destructive">
          <BubbleContent>
            {t("examples.phrase.p011")}
          </BubbleContent>
        </Bubble>
        <Bubble variant="ghost">
          <BubbleContent>
            <span className="whitespace-pre-wrap">
              {`Ghost bubbles work for assistant text and other content that should not be framed.

{t("examples.item.assistantFullWidth")}

{t("examples.phrase.p012")}
`}
            </span>
          </BubbleContent>
        </Bubble>
      </div>
    </Example>
  )
}

function BubbleSizes() {
  const { t } = useTranslations()

  return (
    <Example title={t("examples.section.s002")}>
      <div className="flex w-full max-w-md flex-col gap-8">
        <Bubble>
          <BubbleContent>{t("examples.more.m012")}</BubbleContent>
        </Bubble>
        <Bubble>
          <BubbleContent>
            This bubble has multiple lines. It should wrap to the next line and
            you should see a different radius on the corners.
          </BubbleContent>
        </Bubble>
        <Bubble>
          <BubbleContent>
            <p>{t("examples.more.m013")}</p>
            <p>
              It should wrap to the next line and you should see a different
              radius on the corners.
            </p>
            <p>{t("examples.more.m014")}</p>
          </BubbleContent>
        </Bubble>
      </div>
    </Example>
  )
}

function BubbleGrouped() {
  const { t } = useTranslations()

  return (
    <Example title={t("examples.heading.h023")}>
      <div className="flex w-full max-w-md flex-col gap-8">
        <BubbleGroup>
          <Bubble variant="secondary">
            <BubbleContent>{t("examples.more.m015")}</BubbleContent>
          </Bubble>
          <Bubble variant="secondary">
            <BubbleContent>
              {t("examples.phrase.p013")}
            </BubbleContent>
          </Bubble>
          <Bubble variant="secondary">
            <BubbleContent>{t("examples.more.m016")}</BubbleContent>
          </Bubble>
        </BubbleGroup>
        <BubbleGroup>
          <Bubble variant="tinted" align="end">
            <BubbleContent>{t("examples.more.m017")}</BubbleContent>
          </Bubble>
          <Bubble variant="tinted" align="end">
            <BubbleContent>{t("examples.more.m018")}</BubbleContent>
          </Bubble>
        </BubbleGroup>
      </div>
    </Example>
  )
}

const text = `The accessibility review found two focus states that were visually too subtle in dark mode.

{t("examples.phrase.p014")}

{t("examples.phrase.p015")}

I also recommend keeping the change in the style file instead of the primitive so the other themes can choose their own focus treatment later.`

const previewLength = 180

function BubbleCollapsible() {
  const { t } = useTranslations()

  const [open, setOpen] = React.useState(false)
  const isLong = text.length > previewLength
  const preview = `${text.slice(0, previewLength)}...`

  return (
    <Example title={t("examples.heading.h024")}>
      <div className="flex w-full max-w-md flex-col gap-8">
        <Collapsible isExpanded={open} onExpandedChange={setOpen}>
          <Bubble variant="muted" align="end">
            <BubbleContent className="whitespace-pre-line">
              <div>{open || !isLong ? text : preview}</div>
              {isLong ? (
                <Button
                  slot="trigger"
                  variant="link"
                  className="gap-1 p-0 text-muted-foreground"
                >
                  {open ? "Show less" : "Show more"}
                  <IconPlaceholder
                    lucide="ChevronDownIcon"
                    tabler="IconChevronDown"
                    hugeicons="ArrowDown01Icon"
                    phosphor="CaretDownIcon"
                    remixicon="RiArrowDownSLine"
                    data-icon="inline-end"
                    className="group-data-panel-open/button:rotate-180"
                  />
                </Button>
              ) : null}
            </BubbleContent>
          </Bubble>
        </Collapsible>
        <Bubble variant="ghost">
          <BubbleContent>
            <span className="whitespace-pre-wrap">
              {`Ghost bubbles work for assistant text and other content that should not be framed.

{t("examples.item.assistantFullWidth")}

Use this for content that needs the whole row.`}
            </span>
          </BubbleContent>
        </Bubble>
      </div>
    </Example>
  )
}

function BubbleWithReactions() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.heading.h025")}>
      <div className="flex w-full max-w-md flex-col gap-12">
        <Marker variant="separator">
          <MarkerContent>side=bottom align=end</MarkerContent>
        </Marker>
        <Bubble>
          <BubbleContent>{t("examples.item.oneLineMessage")}</BubbleContent>
          <BubbleReactions
            side="bottom"
            align="end"
            role="img"
            aria-label={t("examples.bubble.reactionThumbsUp")}
          >
            <span>👍</span>
          </BubbleReactions>
        </Bubble>
        <Bubble variant="secondary" align="end">
          <BubbleContent>
            {t("examples.more.longBubble")}
          </BubbleContent>
          <BubbleReactions
            side="bottom"
            align="start"
            role="img"
            aria-label={t("examples.bubble.reactionsThumbsUpSurprised")}
          >
            <span>👍</span>
            <span>😮</span>
          </BubbleReactions>
        </Bubble>
        <Bubble variant="tinted">
          <BubbleContent>
            {t("examples.more.longBubble")}
          </BubbleContent>
          <BubbleReactions
            side="bottom"
            align="end"
            role="img"
            aria-label="Reactions: thumbs up, surprised, fire, eyes, and 8 more"
          >
            <span>👍</span>
            <span>😮</span>
            <span>🔥</span>
            <span>👀</span>
            <span>+8</span>
          </BubbleReactions>
        </Bubble>
        <Marker variant="separator">
          <MarkerContent>side=bottom align=start</MarkerContent>
        </Marker>
        <Bubble variant="secondary">
          <BubbleContent>{t("examples.item.oneLineMessage")}</BubbleContent>
          <BubbleReactions
            side="bottom"
            align="start"
            role="img"
            aria-label={t("examples.bubble.reactionFire")}
          >
            <span>🔥</span>
          </BubbleReactions>
        </Bubble>
        <Bubble variant="secondary">
          <BubbleContent>
            {t("examples.more.longBubble")}
          </BubbleContent>
          <BubbleReactions
            side="bottom"
            align="start"
            role="img"
            aria-label="Reactions: thumbs up, surprised, fire, eyes"
          >
            <span>👍</span>
            <span>😮</span>
            <span>🔥</span>
            <span>👀</span>
          </BubbleReactions>
        </Bubble>
        <Marker variant="separator">
          <MarkerContent>side=top align=start</MarkerContent>
        </Marker>
        <Bubble variant="secondary">
          <BubbleContent>{t("examples.item.oneLineMessage")}</BubbleContent>
          <BubbleReactions
            side="top"
            align="start"
            role="img"
            aria-label={t("examples.bubble.reactionFire")}
          >
            <span>🔥</span>
          </BubbleReactions>
        </Bubble>
        <Bubble variant="secondary">
          <BubbleContent>
            {t("examples.more.longBubble")}
          </BubbleContent>
          <BubbleReactions
            side="top"
            align="start"
            role="img"
            aria-label="Reactions: thumbs up, surprised, fire, eyes"
          >
            <span>👍</span>
            <span>😮</span>
            <span>🔥</span>
            <span>👀</span>
          </BubbleReactions>
        </Bubble>
        <Marker variant="separator">
          <MarkerContent>side=bottom align=end</MarkerContent>
        </Marker>
        <Bubble variant="muted">
          <BubbleContent>{t("examples.item.oneLineMessage")}</BubbleContent>
          <BubbleReactions
            side="top"
            align="end"
            role="img"
            aria-label={t("examples.bubble.reactionThumbsUp")}
          >
            <span>👍</span>
          </BubbleReactions>
        </Bubble>
        <Bubble variant="muted">
          <BubbleContent>
            {t("examples.phrase.p016")}
          </BubbleContent>
          <BubbleReactions
            side="top"
            align="end"
            role="img"
            aria-label="Reactions: thumbs up, surprised, fire, eyes"
            className="px-1.5 py-0.5"
          >
            <span>👍</span>
            <span>😮</span>
            <span>🔥</span>
            <span>👀</span>
          </BubbleReactions>
        </Bubble>
      </div>
    </Example>
  )
}

function BubbleReactionsButtons() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.heading.h026")}>
      <div className="flex w-full max-w-md flex-col gap-8">
        <Bubble>
          <BubbleContent>{t("examples.item.oneLineMessage")}</BubbleContent>
          <BubbleReactions>
            <Button
              variant="outline"
              size="xs"
              onClick={() =>
                toast("You clicked the button in the bubble reaction")
              }
            >
              {t("examples.button")}
            </Button>
          </BubbleReactions>
        </Bubble>
        <Bubble align="end">
          <BubbleContent>{t("examples.item.oneLineMessage")}</BubbleContent>
          <BubbleReactions align="start">
            <Button
              variant="ghost"
              size="icon-xs"
              onClick={() => toast("Confetti!")}
            >
              🎉
            </Button>
          </BubbleReactions>
        </Bubble>
        <Bubble variant="tinted">
          <BubbleContent>
            {t("examples.phrase.p017")}
          </BubbleContent>
          <BubbleReactions className="gap-1 bg-background">
            <Button
              variant="secondary"
              size="icon-xs"
              aria-label="Thumbs up"
              onClick={() => toast("You agree!")}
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
              variant="secondary"
              size="icon-xs"
              aria-label="Thumbs down"
              onClick={() => toast("You disagree!")}
            >
              <IconPlaceholder
                lucide="ThumbsDownIcon"
                tabler="IconThumbDown"
                hugeicons="ThumbsDownIcon"
                phosphor="ThumbsDownIcon"
                remixicon="RiThumbDownLine"
              />
            </Button>
          </BubbleReactions>
        </Bubble>
      </div>
    </Example>
  )
}

function BubbleAlignment() {
  const { t } = useTranslations()

  return (
    <Example title={t("examples.heading.h027")}>
      <div className="flex w-full max-w-md flex-col gap-8">
        <Bubble variant="muted">
          <BubbleContent>{t("examples.more.m019")}</BubbleContent>
        </Bubble>
        <Bubble align="end">
          <BubbleContent>{t("examples.more.m020")}</BubbleContent>
        </Bubble>
        <Bubble variant="muted">
          <BubbleContent>
            This multiline bubble is aligned to the start. The corners should
            adjust when the text wraps to show the grouped side of the
            conversation.
          </BubbleContent>
        </Bubble>
        <Bubble align="end">
          <BubbleContent>
            This multiline bubble is aligned to the end. It should sit on the
            opposite side with the matching corner radius for wrapped text.
          </BubbleContent>
        </Bubble>
      </div>
    </Example>
  )
}

const quickReplies = [
  {
    label: "I need help with my account.",
    message: "I need help with my account.",
  },
  {
    label: "I forgot my password.",
    message: "I forgot my password.",
  },
  {
    label:
      "I have another question. I'd like to talk to a human. Can you help me?",
    message: "I have another question.",
  },
]

function BubbleButtonLinks() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.heading.h028")}>
      <div className="flex w-full max-w-md flex-col gap-8">
        <Bubble>
          <BubbleContent render={(props) => <a href="#" {...props} />}>
            This bubble is a link.
          </BubbleContent>
        </Bubble>
        <Bubble variant="secondary">
          <BubbleContent
            render={(props) => <button type="button" {...props} />}
          >
            This one is a button you can click.
          </BubbleContent>
        </Bubble>
        <Bubble variant="muted">
          <BubbleContent
            render={(props) => <button type="button" {...props} />}
          >
            {t("examples.phrase.p018")}
          </BubbleContent>
        </Bubble>
        <Marker variant="separator">
          <MarkerContent>{t("examples.more.m021")}</MarkerContent>
        </Marker>
        <Bubble>
          <BubbleContent>{t("examples.helpToday")}</BubbleContent>
        </Bubble>
        <BubbleGroup>
          {quickReplies.map((reply) => (
            <Bubble key={reply.label} variant="outline" align="end">
              <BubbleContent
                className="border-dashed border-primary"
                render={(props) => (
                  <button
                    type="button"
                    onClick={() => toast(reply.message)}
                    {...props}
                  />
                )}
              >
                {reply.label}
              </BubbleContent>
            </Bubble>
          ))}
        </BubbleGroup>
      </div>
    </Example>
  )
}
