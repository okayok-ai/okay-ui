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
        <BubbleContent>{t("examples.p40cfa677")}</BubbleContent>
      </Bubble>
      <BubbleGroup>
        <Bubble align="end">
          <BubbleContent>{t("examples.pa10db717")}</BubbleContent>
        </Bubble>
        <Bubble align="end">
          <BubbleContent>{t("examples.p0391f09b")}</BubbleContent>
        </Bubble>
        <Bubble align="end">
          <BubbleContent>{t("examples.p46309ef7")}</BubbleContent>
          <BubbleReactions aria-label={t("examples.p7f8b1ad5")} align="start">
            <span>👀</span>
          </BubbleReactions>
        </Bubble>
      </BubbleGroup>
      <Bubble variant="muted">
        <BubbleContent>
          Want me to diff yesterday&apos;s you against today&apos;s you?
          It&apos;s a bit embarrassing.
        </BubbleContent>
      </Bubble>
    </div>
  )
}
