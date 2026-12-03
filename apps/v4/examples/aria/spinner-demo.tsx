"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import {
  Item,
  ItemContent,
  ItemMedia,
  ItemTitle,
} from "@/styles/aria-nova/ui/item"
import { Spinner } from "@/styles/aria-nova/ui/spinner"

export function SpinnerDemo() {
  const { t } = useTranslations()
  return (
    <div className="flex w-full max-w-xs flex-col gap-4 [--radius:1rem]">
      <Item variant="muted">
        <ItemMedia>
          <Spinner />
        </ItemMedia>
        <ItemContent>
          <ItemTitle className="line-clamp-1">{t("examples.spinner.processingPayment")}</ItemTitle>
        </ItemContent>
        <ItemContent className="flex-none justify-end">
          <span className="text-sm tabular-nums">$100.00</span>
        </ItemContent>
      </Item>
    </div>
  )
}
