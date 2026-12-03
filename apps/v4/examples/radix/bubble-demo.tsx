"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import {
  Bubble,
  BubbleContent,
  BubbleGroup,
  BubbleReactions,
} from "@/styles/radix-rhea/ui/bubble"

export function BubbleDemo() {
  const { t } = useTranslations()
  return (
    <div className="flex w-full max-w-sm flex-col gap-8 py-12">
      <Bubble align="end">
        <BubbleContent>{t("examples.bubble.heyThereWhatsUp")}</BubbleContent>
      </Bubble>
      <BubbleGroup>
        <Bubble variant="muted">
          <BubbleContent>{t("examples.bubble.heyWantSeeChat")}</BubbleContent>
        </Bubble>
        <Bubble variant="muted">
          <BubbleContent>
            {t("visitor.iCanGroupMessagesSwitchSides")}
          </BubbleContent>
          <BubbleReactions role="img" aria-label={t("examples.bubble.reactionThumbsUp")}>
            <span>👍</span>
          </BubbleReactions>
        </Bubble>
      </BubbleGroup>
      <Bubble align="end">
        <BubbleContent>{t("examples.bubble.sureHitMeBest")}</BubbleContent>
      </Bubble>
      <Bubble variant="muted">
        <BubbleContent>
          {t("visitor.yesYouAreReadingADemo")}
        </BubbleContent>
        <BubbleReactions
          role="img"
          aria-label={t("examples.bubble.reactionsThumbsUpFire")}
        >
          <span>👍</span>
          <span>🔥</span>
          <span>👀</span>
          <span>+2</span>
        </BubbleReactions>
      </Bubble>
    </div>
  )
}
