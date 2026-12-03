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

export function ItemVariant() {
  const { t } = useTranslations()
  return (
    <div className="flex w-full max-w-md flex-col gap-6">
      <Item>
        <ItemMedia variant="icon">
          <InboxIcon />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>{t("examples.item.defaultVariant")}</ItemTitle>
          <ItemDescription>
            {t("visitor.transparentBackgroundWithNoBorder")}
          </ItemDescription>
        </ItemContent>
      </Item>
      <Item variant="outline">
        <ItemMedia variant="icon">
          <InboxIcon />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>{t("examples.item.outlineVariant")}</ItemTitle>
          <ItemDescription>
            {t("visitor.outlinedStyleWithAVisibleBorder")}
          </ItemDescription>
        </ItemContent>
      </Item>
      <Item variant="muted">
        <ItemMedia variant="icon">
          <InboxIcon />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>{t("examples.item.mutedVariant")}</ItemTitle>
          <ItemDescription>
            {t("visitor.mutedBackgroundForSecondaryContent")}
          </ItemDescription>
        </ItemContent>
      </Item>
    </div>
  )
}
