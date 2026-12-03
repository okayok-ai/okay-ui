"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { InboxIcon } from "lucide-react"

import {
  Item,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@/styles/radix-nova/ui/item"

export function ItemSizeDemo() {
  const { t } = useTranslations()
  return (
    <div className="flex w-full max-w-md flex-col gap-6">
      <Item variant="outline">
        <ItemMedia variant="icon">
          <InboxIcon />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>{t("examples.item.defaultSize")}</ItemTitle>
          <ItemDescription>
            {t("visitor.theStandardSizeForMostUse")}
          </ItemDescription>
        </ItemContent>
      </Item>
      <Item variant="outline" size="sm">
        <ItemMedia variant="icon">
          <InboxIcon />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>{t("examples.item.smallSize")}</ItemTitle>
          <ItemDescription>{t("examples.item.compactSizeDenseLayouts")}</ItemDescription>
        </ItemContent>
      </Item>
      <Item variant="outline" size="xs">
        <ItemMedia variant="icon">
          <InboxIcon />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>{t("examples.item.extraSmallSize")}</ItemTitle>
          <ItemDescription>{t("examples.item.mostCompactSizeAvailable")}</ItemDescription>
        </ItemContent>
      </Item>
    </div>
  )
}
