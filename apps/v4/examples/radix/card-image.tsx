"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Badge } from "@/styles/radix-nova/ui/badge"
import { Button } from "@/styles/radix-nova/ui/button"
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/styles/radix-nova/ui/card"

export function CardImage() {
  const { t } = useTranslations()
  return (
    <Card className="relative mx-auto w-full max-w-sm pt-0">
      <div className="absolute inset-0 z-30 aspect-video bg-black/35" />
      <img
        src="https://avatar.vercel.sh/shadcn1"
        alt={t("examples.alt.eventCover")}
        className="relative z-20 aspect-video w-full object-cover brightness-60 grayscale dark:brightness-40"
      />
      <CardHeader>
        <CardAction>
          <Badge variant="secondary">{t("blocks.featured")}</Badge>
        </CardAction>
        <CardTitle>{t("examples.card.designSystemsMeetup")}</CardTitle>
        <CardDescription>
          {t("visitor.aPracticalTalkOnComponentApis")}
        </CardDescription>
      </CardHeader>
      <CardFooter>
        <Button className="w-full">{t("examples.card.viewEvent")}</Button>
      </CardFooter>
    </Card>
  )
}
