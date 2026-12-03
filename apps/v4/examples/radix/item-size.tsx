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
          <ItemTitle>{t("examples.p189180c6")}</ItemTitle>
          <ItemDescription>
            The standard size for most use cases.
          </ItemDescription>
        </ItemContent>
      </Item>
      <Item variant="outline" size="sm">
        <ItemMedia variant="icon">
          <InboxIcon />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>{t("examples.p2ba5e7ee")}</ItemTitle>
          <ItemDescription>{t("examples.pb9faa7fa")}</ItemDescription>
        </ItemContent>
      </Item>
      <Item variant="outline" size="xs">
        <ItemMedia variant="icon">
          <InboxIcon />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>{t("examples.p755b398d")}</ItemTitle>
          <ItemDescription>{t("examples.p8c492b9f")}</ItemDescription>
        </ItemContent>
      </Item>
    </div>
  )
}
