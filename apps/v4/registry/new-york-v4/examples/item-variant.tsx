"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Button } from "@/registry/new-york-v4/ui/button"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemTitle,
} from "@/registry/new-york-v4/ui/item"

export default function ItemVariant() {
  const { t } = useTranslations()

  return (
    <div className="flex flex-col gap-6">
      <Item>
        <ItemContent>
          <ItemTitle>{t("examples.item.defaultVariant")}</ItemTitle>
          <ItemDescription>
            {t("visitor.standardStylingWithSubtleBackgroundAnd")}
          </ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button variant="outline" size="sm">
            {t("create.open")}
          </Button>
        </ItemActions>
      </Item>
      <Item variant="outline">
        <ItemContent>
          <ItemTitle>{t("examples.item.outlineVariant")}</ItemTitle>
          <ItemDescription>
            {t("visitor.outlinedStyleWithClearBordersAnd")}
          </ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button variant="outline" size="sm">
            {t("create.open")}
          </Button>
        </ItemActions>
      </Item>
      <Item variant="muted">
        <ItemContent>
          <ItemTitle>{t("examples.item.mutedVariant")}</ItemTitle>
          <ItemDescription>
            {t("visitor.subduedAppearanceWithMutedColorsFor")}
          </ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button variant="outline" size="sm">
            {t("create.open")}
          </Button>
        </ItemActions>
      </Item>
    </div>
  )
}
