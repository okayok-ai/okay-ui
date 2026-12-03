"use client"

import { useTranslations } from "@/lib/i18n/use-translations"


import { useCopy } from "@/lib/i18n/use-copy"
import { Button } from "@/registry/bases/ui-sdk/ui/button"
import { Card, CardContent } from "@/registry/bases/ui-sdk/ui/card"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/registry/bases/ui-sdk/ui/empty"
import { IconPlaceholder } from "@/app/(create)/components/icon-placeholder"

export function EmptyConnectBank() {
  const { t } = useTranslations()

  const copyText = useCopy()

  return (
    <Card>
      <CardContent>
        <Empty className="p-4">
          <EmptyMedia variant="icon">
            <IconPlaceholder
              lucide="CreditCardIcon"
              tabler="IconCreditCard"
              hugeicons="CreditCardIcon"
              phosphor="CreditCardIcon"
              remixicon="RiBankCardLine"
            />
          </EmptyMedia>
          <EmptyHeader>
            <EmptyTitle>{copyText("Connect Bank")}</EmptyTitle>
            <EmptyDescription>
              {copyText("Link your payout method to receive monthly royalty distributions automatically.")} </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button>{copyText("Set Up Payouts")}</Button>
          </EmptyContent>
        </Empty>
      </CardContent>
    </Card>
  )
}
