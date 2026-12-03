"use client"

import { useTranslations } from "@/lib/i18n/use-translations"

import { toast } from "sonner"

import {
  Bubble,
  BubbleContent,
  BubbleReactions,
} from "@/styles/radix-rhea/ui/bubble"
import { Button } from "@/styles/radix-rhea/ui/button"

export function BubbleReactionsDemo() {
  const { t } = useTranslations()
  return (
    <div className="flex w-full max-w-sm flex-col gap-12 py-12">
      <Bubble variant="muted" align="end">
        <BubbleContent>
          {t("visitor.iDonTNeedTestsI")}
        </BubbleContent>
        <BubbleReactions
          align="start"
          role="img"
          aria-label={t("examples.bubble.reactionsThumbsUpSurprised")}
        >
          <span>👍</span>
          <span>😮</span>
        </BubbleReactions>
      </Bubble>
      <Bubble variant="muted">
        <BubbleContent>
          {t("visitor.boldFineILlAddSome")}
        </BubbleContent>
        <BubbleReactions
          role="img"
          aria-label={t("examples.bubble.reactionsEyesRocket2")}
        >
          <span>👀</span>
          <span>🚀</span>
          <span>+2</span>
        </BubbleReactions>
      </Bubble>
      <Bubble variant="default" align="end">
        <BubbleContent>
          {t("visitor.testsPassedOnTheFirstTry")}
        </BubbleContent>
        <BubbleReactions
          side="top"
          align="start"
          role="img"
          aria-label={t("examples.bubble.reactionsPartyPopperClapping")}
        >
          <span>🎉</span>
          <span>👏</span>
        </BubbleReactions>
      </Bubble>
      <Bubble variant="destructive">
        <BubbleContent>{t("examples.bubble.sureRunCommand")}</BubbleContent>
        <BubbleReactions>
          <Button
            variant="ghost"
            size="xs"
            onClick={() => toast.success(t("visitor.youClickedYesRunningCommand"))}
          >
            {t("visitor.yesRunIt")}
          </Button>
        </BubbleReactions>
      </Bubble>
    </div>
  )
}
