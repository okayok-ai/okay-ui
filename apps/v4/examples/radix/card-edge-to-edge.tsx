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

export function CardEdgeToEdge() {
  const { t } = useTranslations()
  return (
    <Card className="mx-auto w-full max-w-sm">
      <CardHeader>
        <CardTitle>{t("examples.card.termsOfService")}</CardTitle>
        <CardDescription>
          {t("visitor.reviewTheTermsBeforeAcceptingThe")}
        </CardDescription>
      </CardHeader>
      <CardContent className="-mb-(--card-spacing)">
        <div className="-mx-(--card-spacing) max-h-48 space-y-4 overflow-y-scroll border-t bg-muted/50 px-(--card-spacing) py-4 text-sm leading-relaxed">
          <p>
            {t("visitor.theseTermsGovernYourUseOf")}
          </p>
          <p>
            {t("visitor.youAreResponsibleForTheContent")}
          </p>
          <p>
            {t("visitor.weMayUpdateFeaturesOrLimits")}
          </p>
          <p>
            {t("visitor.byContinuingYouAgreeToKeep")}
          </p>
        </div>
      </CardContent>
      <CardFooter className="justify-end gap-2">
        <Button variant="outline">{t("examples.card.decline")}</Button>
        <Button>{t("examples.card.accept")}</Button>
      </CardFooter>
    </Card>
  )
}
