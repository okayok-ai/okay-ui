"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { fillMessage } from "@/lib/i18n/messages"

import {
  Example,
  ExampleWrapper,
} from "@/registry/bases/aria/components/example"
import { Button } from "@/registry/bases/aria/ui/button"
import {
  Dialog,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/registry/bases/aria/ui/dialog"
import {
  HoverCard,
  HoverCardTrigger,
} from "@/registry/bases/aria/ui/hover-card"

export default function HoverCardExample() {
  return (
    <ExampleWrapper>
      <HoverCardSides />
      <HoverCardInDialog />
    </ExampleWrapper>
  )
}

const HOVER_CARD_PLACEMENTS = [
  "start",
  "left",
  "top",
  "bottom",
  "right",
  "end",
] as const

function HoverCardSides() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.section.s003")} containerClassName="col-span-2">
      <div className="flex flex-wrap items-center justify-center gap-2">
        {HOVER_CARD_PLACEMENTS.map((placement) => (
          <HoverCardTrigger key={placement} delay={100} closeDelay={100}>
            <Button variant="outline" className="capitalize">
              {hoverSideLabel(placement, t)}
            </Button>
            <HoverCard placement={placement}>
              <div className="flex flex-col style-vega:gap-2 style-nova:gap-1.5 style-lyra:gap-1 style-maia:gap-2 style-mira:gap-1 style-luma:gap-2">
                <h4 className="font-medium">{t("examples.hoverCard.hoverCard")}</h4>
                <p>
                  {fillMessage(t("examples.hoverCard.appearsOnSide"), { side: hoverSideLabel(placement, t) })}
                </p>
              </div>
            </HoverCard>
          </HoverCardTrigger>
        ))}
      </div>
    </Example>
  )
}

function HoverCardInDialog() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.section.s004")}>
      <DialogTrigger>
        <Button variant="outline">{t("examples.openDialog")}</Button>
        <Dialog>
          <DialogHeader>
            <DialogTitle>{t("examples.more.m070")}</DialogTitle>
            <DialogDescription>
              {t("examples.phrase.p047")}
            </DialogDescription>
          </DialogHeader>
          <HoverCardTrigger delay={100} closeDelay={100}>
            <Button variant="outline" className="w-fit">
              {t("examples.hover.me")}
            </Button>
            <HoverCard>
              <div className="flex flex-col style-vega:gap-2 style-nova:gap-1.5 style-lyra:gap-1 style-maia:gap-2 style-mira:gap-1 style-luma:gap-2">
                <h4 className="font-medium">{t("examples.hoverCard.hoverCard")}</h4>
                <p>
                  {t("examples.paragraph.g030")}
                </p>
              </div>
            </HoverCard>
          </HoverCardTrigger>
        </Dialog>
      </DialogTrigger>
    </Example>
  )
}

/** 把悬停方向显示成当前语言。传给组件的方向值保持不变。 */
function hoverSideLabel(side: string, t: (key: string) => string) {
  if (side === "top") return t("examples.side.top")
  if (side === "bottom") return t("examples.side.bottom")
  if (side === "left") return t("examples.side.left")
  if (side === "right") return t("examples.side.right")
  if (side === "inline-start") return t("examples.side.inlineStart")
  if (side === "inline-end") return t("examples.side.inlineEnd")
  if (side === "start") return t("examples.side.start")
  if (side === "end") return t("examples.side.end")
  return side
}
