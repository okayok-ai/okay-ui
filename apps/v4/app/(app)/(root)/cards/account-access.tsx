"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import {
  AlertCircleIcon,
  ArrowRight01Icon,
  SquareLock02Icon,
} from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"

import { Button } from "@/styles/base-rhea/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/styles/base-rhea/ui/card"
import { Field, FieldGroup, FieldLabel } from "@/styles/base-rhea/ui/field"
import { Input } from "@/styles/base-rhea/ui/input"
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@/styles/base-rhea/ui/item"

export function AccountAccess() {
  const { t } = useTranslations()
  return (
    <Card>
      <CardHeader>
        <CardTitle>{t("homeCards.accountAccess")}</CardTitle>
<CardDescription>
          {t("homeCards.accountAccessDescription")}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="email-address">{t("homeCards.emailAddress")}</FieldLabel>
            <Input
              id="email-address"
              type="email"
              placeholder="artist@studio.inc"
            />
          </Field>
          <Field>
            <div className="flex items-center justify-between">
              <FieldLabel htmlFor="current-password">
                {t("homeCards.currentPassword")}
              </FieldLabel>
              <a
                href="#"
                className="text-xs font-medium tracking-wider text-muted-foreground uppercase hover:text-foreground"
              >
                {t("homeCards.forgot")}
              </a>
            </div>
            <Input
              id="current-password"
              type="password"
              placeholder="••••••••••••••••••••••••"
            />
          </Field>
        </FieldGroup>
      </CardContent>
      <CardFooter className="flex-col gap-4">
        <Button className="w-full">
          <HugeiconsIcon icon={SquareLock02Icon} strokeWidth={2} />
          {t("homeCards.updateSecurity")}
        </Button>
        <Item variant="muted" render={<a href="#" />}>
          <ItemMedia variant="icon">
            <HugeiconsIcon
              icon={AlertCircleIcon}
              className="text-destructive"
              strokeWidth={2}
            />
          </ItemMedia>
          <ItemContent>
<ItemTitle>{t("homeCards.dangerZone")}</ItemTitle>
            <ItemDescription className="line-clamp-1">
              {t("homeCards.archiveAccount")}
            </ItemDescription>
          </ItemContent>
          <HugeiconsIcon
            icon={ArrowRight01Icon}
            className="size-4"
            strokeWidth={2}
          />
        </Item>
      </CardFooter>
    </Card>
  )
}
