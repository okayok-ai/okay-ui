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
          <ItemTitle>{t("examples.p14d5c9fd")}</ItemTitle>
          <ItemDescription>{t("examples.p64a87f7d")}</ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button variant="outline" size="sm">
            Action
          </Button>
        </ItemActions>
      </Item>
      <Item variant="muted">
        <ItemContent>
          <ItemTitle>{t("examples.p18ced5c7")}</ItemTitle>
          <ItemDescription>{t("examples.p3c351344")}</ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button variant="outline" size="sm">
            Action
          </Button>
        </ItemActions>
      </Item>
      <Item variant="muted">
        <ItemContent>
          <ItemTitle>{t("examples.pe44739c3")}</ItemTitle>
          <ItemDescription>{t("examples.pb545d5fb")}</ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button variant="outline" size="sm">
            Action
          </Button>
        </ItemActions>
      </Item>
    </ItemGroup>
  )
}
