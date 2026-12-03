"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { ChevronRightIcon, ExternalLinkIcon } from "lucide-react"

import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemTitle,
} from "@/registry/new-york-v4/ui/item"

export default function ItemLink() {
  const { t } = useTranslations()

  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <Item asChild>
        <a href="#">
          <ItemContent>
            <ItemTitle>{t("examples.item.visitOurDocumentation")}</ItemTitle>
            <ItemDescription>
              {t("visitor.learnHowToGetStartedWith")}
            </ItemDescription>
          </ItemContent>
          <ItemActions>
            <ChevronRightIcon className="size-4" />
          </ItemActions>
        </a>
      </Item>
      <Item variant="outline" asChild>
        <a href="#" target="_blank" rel="noopener noreferrer">
          <ItemContent>
            <ItemTitle>{t("examples.item.externalResource")}</ItemTitle>
            <ItemDescription>
              {t("visitor.opensInANewTabWith")}
            </ItemDescription>
          </ItemContent>
          <ItemActions>
            <ExternalLinkIcon className="size-4" />
          </ItemActions>
        </a>
      </Item>
    </div>
  )
}
