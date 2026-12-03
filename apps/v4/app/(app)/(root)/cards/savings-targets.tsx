"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/styles/base-rhea/ui/card"
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemFooter,
  ItemGroup,
} from "@/styles/base-rhea/ui/item"
import { Progress } from "@/styles/base-rhea/ui/progress"

export function SavingsTargets() {
  const { t } = useTranslations()
  return (
    <Card>
      <CardHeader>
        <CardTitle>{t("homeCards.savingsTargets")}</CardTitle>
<CardDescription>
          {t("homeCards.savingsDescription")}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ItemGroup className="gap-3">
          <Item
            role="listitem"
            variant="muted"
            className="flex-col items-stretch"
          >
            <ItemContent className="gap-3">
              <ItemDescription className="cn-font-heading text-xs font-medium tracking-wider text-muted-foreground uppercase">
                {t("homeCards.retirement")}
              </ItemDescription>
              <span className="text-3xl font-semibold tabular-nums">
                $420,000
              </span>
              <Progress value={65} aria-label={t("homeCards.retirementProgress")} />
            </ItemContent>
            <ItemFooter>
              <span className="text-sm text-muted-foreground">
                {t("homeCards.achieved65")}
              </span>
              <span className="text-sm font-medium tabular-nums">$273,000</span>
            </ItemFooter>
          </Item>
          <Item
            role="listitem"
            variant="muted"
            className="flex-col items-stretch"
          >
            <ItemContent className="gap-3">
              <ItemDescription className="cn-font-heading text-xs font-medium tracking-wider text-muted-foreground uppercase">
                {t("homeCards.realEstate")}
              </ItemDescription>
              <span className="text-3xl font-semibold tabular-nums">
                $85,000
              </span>
              <Progress value={32} aria-label={t("homeCards.realEstateProgress")} />
            </ItemContent>
            <ItemFooter>
              <span className="text-sm text-muted-foreground">
                {t("homeCards.achieved32")}
              </span>
              <span className="text-sm font-medium tabular-nums">$27,200</span>
            </ItemFooter>
          </Item>
        </ItemGroup>
      </CardContent>
      <CardFooter>
<CardDescription className="text-center">
          {t("homeCards.targetsMissed")}
        </CardDescription>
      </CardFooter>
    </Card>
  )
}
