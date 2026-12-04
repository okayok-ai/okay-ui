"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { fillMessage } from "@/lib/i18n/messages"

import {
  Example,
  ExampleWrapper,
} from "@/registry/bases/radix/components/example"
import { Button } from "@/registry/bases/radix/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/registry/bases/radix/ui/dialog"
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/registry/bases/radix/ui/hover-card"

export default function HoverCardExample() {
  return (
    <ExampleWrapper>
      <HoverCardSides />
      <HoverCardInDialog />
    </ExampleWrapper>
  )
}

const HOVER_CARD_SIDES = ["top", "right", "bottom", "left"] as const

function HoverCardSides() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.section.s003")}>
      <div className="flex flex-wrap items-center justify-center gap-4">
        {HOVER_CARD_SIDES.map((side) => (
          <HoverCard key={side} openDelay={100} closeDelay={100}>
            <HoverCardTrigger asChild>
              <Button
                variant="outline"
                className="capitalize style-sera:uppercase"
              >
                {hoverSideLabel(side, t)}
              </Button>
            </HoverCardTrigger>
            <HoverCardContent side={side} className="w-64">
              <div className="flex flex-col style-vega:gap-2 style-nova:gap-1.5 style-lyra:gap-1 style-maia:gap-2 style-mira:gap-1 style-luma:gap-2 style-sera:gap-2">
                <h4 className="font-medium style-sera:font-heading style-sera:font-semibold style-sera:tracking-wide">
                  {t("examples.hoverCard.hoverCard")}
                </h4>
                <p className="style-sera:leading-relaxed">
                  {fillMessage(t("examples.hoverCard.appearsOnSide"), { side: hoverSideLabel(side, t) })}
                </p>
              </div>
            </HoverCardContent>
          </HoverCard>
        ))}
      </div>
    </Example>
  )
}

function HoverCardInDialog() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.section.s004")}>
      <Dialog>
        <DialogTrigger asChild>
          <Button variant="outline">{t("examples.openDialog")}</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t("examples.more.m070")}</DialogTitle>
            <DialogDescription>
              {t("examples.phrase.p047")}
            </DialogDescription>
          </DialogHeader>
          <HoverCard openDelay={100} closeDelay={100}>
            <HoverCardTrigger asChild>
              <Button variant="outline" className="w-fit">
                {t("examples.hover.me")}
              </Button>
            </HoverCardTrigger>
            <HoverCardContent className="w-64">
              <div className="flex flex-col style-vega:gap-2 style-nova:gap-1.5 style-lyra:gap-1 style-maia:gap-2 style-mira:gap-1 style-luma:gap-2 style-sera:gap-2">
                <h4 className="font-medium style-sera:font-heading style-sera:font-semibold style-sera:tracking-wide">
                  {t("examples.hoverCard.hoverCard")}
                </h4>
                <p className="style-sera:leading-relaxed">
                  {t("examples.paragraph.g030")}
                </p>
              </div>
            </HoverCardContent>
          </HoverCard>
        </DialogContent>
      </Dialog>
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
