"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { ShieldAlertIcon } from "lucide-react"

import { Button } from "@/styles/radix-nova/ui/button"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@/styles/radix-nova/ui/item"

export function ItemIcon() {
  const { t } = useTranslations()
  return (
    <div className="flex w-full max-w-lg flex-col gap-6">
      <Item variant="outline">
        <ItemMedia variant="icon">
          <ShieldAlertIcon />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>{t("examples.item.securityAlert")}</ItemTitle>
          <ItemDescription>
            {t("visitor.newLoginDetectedFromUnknownDevice")}
          </ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button size="sm" variant="outline">
            {t("visitor.review")}
          </Button>
        </ItemActions>
      </Item>
    </div>
  )
}
