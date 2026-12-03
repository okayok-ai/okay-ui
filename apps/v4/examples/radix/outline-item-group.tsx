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
          <ItemTitle>{t("examples.shared.item1")}</ItemTitle>
          <ItemDescription>{t("examples.outlineItemGroup.firstItemWithIcon")}</ItemDescription>
        </ItemContent>
      </Item>
      <Item variant="outline">
        <ItemMedia variant="icon">
          <InboxIcon />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>{t("examples.shared.item2")}</ItemTitle>
          <ItemDescription>{t("examples.outlineItemGroup.secondItemWithIcon")}</ItemDescription>
        </ItemContent>
      </Item>
      <Item variant="outline">
        <ItemMedia variant="icon">
          <InboxIcon />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>{t("examples.shared.item3")}</ItemTitle>
          <ItemDescription>{t("examples.outlineItemGroup.thirdItemWithIcon")}</ItemDescription>
        </ItemContent>
      </Item>
    </ItemGroup>
  )
}
