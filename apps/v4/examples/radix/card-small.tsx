"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Button } from "@/styles/radix-nova/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/styles/radix-nova/ui/card"

export function CardSmall() {
  const { t } = useTranslations()
  return (
    <Card size="sm" className="mx-auto w-full max-w-sm">
      <CardHeader>
        <CardTitle>{t("examples.card.smallCard")}</CardTitle>
        <CardDescription>
          {t("visitor.thisCardUsesTheSmallSize")}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p>
          {t("visitor.theCardComponentSupportsASize")}
        </p>
      </CardContent>
      <CardFooter>
        <Button variant="outline" size="sm" className="w-full">
          {t("visitor.action")}
        </Button>
      </CardFooter>
    </Card>
  )
}
