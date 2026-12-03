"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Cancel01Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"

import { Button } from "@/styles/base-rhea/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/styles/base-rhea/ui/card"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/styles/base-rhea/ui/field"
import { Progress } from "@/styles/base-rhea/ui/progress"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/styles/base-rhea/ui/select"
import { Textarea } from "@/styles/base-rhea/ui/textarea"

const CURRENCIES = [
  { labelKey: "homeCards.currencyUsd", value: "usd" },
  { labelKey: "homeCards.currencyEur", value: "eur" },
  { labelKey: "homeCards.currencyGbp", value: "gbp" },
  { labelKey: "homeCards.currencyYen", value: "jpy" },
]

export function PayoutThreshold() {
  const { t } = useTranslations()
  return (
    <Card>
      <CardHeader>
        <CardTitle>{t("homeCards.payoutThreshold")}</CardTitle>
<CardDescription>
          {t("homeCards.payoutDescription")}
        </CardDescription>
        <CardAction>
          <Button
            variant="ghost"
            size="icon-sm"
            className="bg-muted"
            aria-label={t("homeCards.dismissPayout")}
          >
            <HugeiconsIcon icon={Cancel01Icon} strokeWidth={2} />
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="preferred-currency">
              {t("homeCards.preferredCurrency")}
            </FieldLabel>
            <Select items={CURRENCIES} defaultValue="usd">
              <SelectTrigger id="preferred-currency" className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  {CURRENCIES.map((item) => (
                    <SelectItem key={item.value} value={item.value}>
                      {t(item.labelKey)}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </Field>
          <Field>
            <div className="flex items-baseline justify-between">
              <FieldLabel id="min-payout-label">
                {t("homeCards.minimumPayout")}
              </FieldLabel>
              <span className="text-2xl font-semibold tabular-nums">
                $2500.00
              </span>
            </div>
            <Progress
              value={25}
              aria-labelledby="min-payout-label"
              aria-valuetext="$2,500 of $10,000"
            />
            <div className="flex items-center justify-between">
              <FieldDescription>$50 ({t("homeCards.min")})</FieldDescription>
              <FieldDescription>$10,000 ({t("homeCards.max")})</FieldDescription>
            </div>
          </Field>
          <Field>
            <FieldLabel htmlFor="payout-notes">{t("homeCards.notes")}</FieldLabel>
            <Textarea
              id="payout-notes"
              placeholder={t("homeCards.notesPlaceholder")}
              className="min-h-[100px]"
            />
          </Field>
        </FieldGroup>
      </CardContent>
      <CardFooter>
        <Button className="w-full">{t("homeCards.saveThreshold")}</Button>
      </CardFooter>
    </Card>
  )
}
