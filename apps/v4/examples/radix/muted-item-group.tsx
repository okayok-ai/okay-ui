"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Button } from "@/styles/radix-nova/ui/button"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemTitle,
} from "@/styles/radix-nova/ui/item"

export function MutedItemGroup() {
  const { t } = useTranslations()
  return (
    <ItemGroup>
      <Item variant="muted">
        <ItemContent>
          <ItemTitle>{t("examples.shared.item1")}</ItemTitle>
          <ItemDescription>{t("examples.mutedItemGroup.firstItemMutedGroup")}</ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button variant="outline" size="sm">
            {t("visitor.action")}
          </Button>
        </ItemActions>
      </Item>
      <Item variant="muted">
        <ItemContent>
          <ItemTitle>{t("examples.shared.item2")}</ItemTitle>
          <ItemDescription>{t("examples.mutedItemGroup.secondItemMutedGroup")}</ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button variant="outline" size="sm">
            {t("visitor.action")}
          </Button>
        </ItemActions>
      </Item>
      <Item variant="muted">
        <ItemContent>
          <ItemTitle>{t("examples.shared.item3")}</ItemTitle>
          <ItemDescription>{t("examples.mutedItemGroup.thirdItemMutedGroup")}</ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button variant="outline" size="sm">
            {t("visitor.action")}
          </Button>
        </ItemActions>
      </Item>
    </ItemGroup>
  )
}
