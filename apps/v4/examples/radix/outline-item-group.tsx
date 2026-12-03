"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { InboxIcon } from "lucide-react"

import {
  Item,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "@/styles/radix-nova/ui/item"

export function OutlineItemGroup() {
  const { t } = useTranslations()
  return (
    <ItemGroup>
      <Item variant="outline">
        <ItemMedia variant="icon">
          <InboxIcon />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>{t("examples.p14d5c9fd")}</ItemTitle>
          <ItemDescription>{t("examples.p67aa0ebe")}</ItemDescription>
        </ItemContent>
      </Item>
      <Item variant="outline">
        <ItemMedia variant="icon">
          <InboxIcon />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>{t("examples.p18ced5c7")}</ItemTitle>
          <ItemDescription>{t("examples.pf9731d2d")}</ItemDescription>
        </ItemContent>
      </Item>
      <Item variant="outline">
        <ItemMedia variant="icon">
          <InboxIcon />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>{t("examples.pe44739c3")}</ItemTitle>
          <ItemDescription>{t("examples.pea8c1568")}</ItemDescription>
        </ItemContent>
      </Item>
    </ItemGroup>
  )
}
