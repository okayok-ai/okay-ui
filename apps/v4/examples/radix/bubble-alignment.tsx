"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Bubble, BubbleContent } from "@/styles/radix-rhea/ui/bubble"

export function BubbleAlignmentDemo() {
  const { t } = useTranslations()

  return (
    <div className="flex w-full max-w-sm flex-col gap-8 py-12">
      <Bubble variant="muted">
        <BubbleContent>
          {t("visitor.thisBubbleIsAlignedToThe")}
        </BubbleContent>
      </Bubble>
      <Bubble align="end">
        <BubbleContent>
          {t("visitor.thisBubbleIsAlignedToThe2")}
        </BubbleContent>
      </Bubble>
    </div>
  )
}
