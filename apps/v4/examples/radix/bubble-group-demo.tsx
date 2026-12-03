"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import {
  Bubble,
  BubbleContent,
  BubbleGroup,
  BubbleReactions,
} from "@/styles/radix-rhea/ui/bubble"

export function BubbleGroupDemo() {
  const { t } = useTranslations()
  return (
    <div className="flex w-full max-w-sm flex-col gap-8 py-12">
      <Bubble variant="muted">
        <BubbleContent>{t("examples.bubble.tellMeWhatsIssue")}</BubbleContent>
      </Bubble>
      <BubbleGroup>
        <Bubble align="end">
          <BubbleContent>{t("examples.bubble.tellMe")}</BubbleContent>
        </Bubble>
        <Bubble align="end">
          <BubbleContent>{t("examples.bubble.workedYesterdayBroke")}</BubbleContent>
        </Bubble>
        <Bubble align="end">
          <BubbleContent>{t("examples.bubble.findBugFix")}</BubbleContent>
          <BubbleReactions aria-label={t("examples.bubble.reactionsEyes")} align="start">
            <span>👀</span>
          </BubbleReactions>
        </Bubble>
      </BubbleGroup>
      <Bubble variant="muted">
        <BubbleContent>
          {t("visitor.wantMeToDiffYesterdayS")}
        </BubbleContent>
      </Bubble>
    </div>
  )
}
