"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Button } from "@/styles/radix-nova/ui/button"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/styles/radix-nova/ui/empty"
import { Spinner } from "@/styles/radix-nova/ui/spinner"

export function SpinnerEmpty() {
  const { t } = useTranslations()

  return (
    <Empty className="w-full">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <Spinner />
        </EmptyMedia>
        <EmptyTitle>{t("examples.spinner.processingYourRequest")}</EmptyTitle>
        <EmptyDescription>
          {t("visitor.pleaseWaitWhileWeProcessYour")}
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button variant="outline" size="sm">
          {t("common.cancel")}</Button>
      </EmptyContent>
    </Empty>
  )
}
