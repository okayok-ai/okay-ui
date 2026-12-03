"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Markdown } from "@/components/markdown"
import {
  Bubble,
  BubbleContent,
  BubbleReactions,
} from "@/styles/radix-rhea/ui/bubble"

export function BubbleVariantsDemo() {
  const { t } = useTranslations()
  return (
    <div className="flex w-full max-w-sm flex-col gap-12 py-12">
      <Bubble>
        <BubbleContent>{t("examples.bubble.defaultPrimaryBubble")}</BubbleContent>
      </Bubble>
      <Bubble variant="secondary" align="end">
        <BubbleContent>{t("examples.bubble.secondaryVariant")}</BubbleContent>
      </Bubble>
      <Bubble variant="muted">
        <BubbleContent>
          {t("visitor.thisOneIsMutedItUses")}
        </BubbleContent>
        <BubbleReactions role="img" aria-label={t("examples.bubble.reactionThumbsUp")}>
          <span>👍</span>
        </BubbleReactions>
      </Bubble>
      <Bubble variant="tinted" align="end">
        <BubbleContent>
          {t("visitor.thisOneIsTintedTheTint")}
        </BubbleContent>
      </Bubble>
      <Bubble variant="outline">
        <BubbleContent>{t("examples.bubble.alsoUseOutlinedVariant")}</BubbleContent>
      </Bubble>
      <Bubble variant="destructive" align="end">
        <BubbleContent>{t("examples.bubble.destructiveVariantReaction")}</BubbleContent>
        <BubbleReactions role="img" aria-label={t("examples.bubble.reactionFire")}>
          <span>🔥</span>
        </BubbleReactions>
      </Bubble>
      <Bubble variant="ghost">
        <BubbleContent>
          <Markdown>{`Ghost bubbles work for assistant text, **markdown**, and other content that should not be framed.

This is perfect for assistant messages that should not have a frame and can take the full width of the container. You can also render \`code\` in it.

Ghost bubbles are full width and can take the full width of the container.
`}</Markdown>
        </BubbleContent>
      </Bubble>
    </div>
  )
}
