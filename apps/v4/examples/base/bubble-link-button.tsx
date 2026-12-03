"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { toast } from "sonner"

import {
  Bubble,
  BubbleContent,
  BubbleGroup,
} from "@/styles/base-rhea/ui/bubble"

export function BubbleLinkButtonDemo() {
  const { t } = useTranslations()

  return (
    <div className="flex w-full max-w-sm flex-col gap-8 py-12">
      <Bubble variant="muted">
        <BubbleContent>{t("examples.helpToday")}</BubbleContent>
      </Bubble>
      <BubbleGroup>
        <Bubble variant="tinted" align="end">
          <BubbleContent
            render={
              <button onClick={() => toast(t("visitor.youClickedForgotPassword"))} />
            }
          >
            {t("visitor.iForgotMyPassword")}
          </BubbleContent>
        </Bubble>
        <Bubble variant="tinted" align="end">
          <BubbleContent
            render={
              <button
                onClick={() => toast(t("visitor.youClickedHelpWithSubscription"))}
              />
            }
          >
            {t("visitor.iNeedHelpWithMySubscription")}
          </BubbleContent>
        </Bubble>
        <Bubble variant="tinted" align="end">
          <BubbleContent
            render={
              <button
                onClick={() =>
                  toast(t("visitor.youClickedSomethingElseTalkTo"))
                }
              />
            }
          >
            {t("visitor.somethingElseTalkToAHuman")}
          </BubbleContent>
        </Bubble>
      </BubbleGroup>
    </div>
  )
}
