"use client"


import { useTranslations } from "@/lib/i18n/use-translations"
import { useCopy } from "@/lib/i18n/use-copy"
import { Alert, AlertDescription } from "@/registry/bases/ui-sdk/ui/alert"
import { Badge } from "@/registry/bases/ui-sdk/ui/badge"
import { Button } from "@/registry/bases/ui-sdk/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/registry/bases/ui-sdk/ui/card"
import {
  Item,
  ItemContent,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "@/registry/bases/ui-sdk/ui/item"
import { IconPlaceholder } from "@/app/(create)/components/icon-placeholder"

// Agent feature descriptions.

export function ActivateAgentDialog() {
  const copyText = useCopy()
  const { t } = useTranslations()
  const agentFeatures = [
    {
      id: "code-reviews",
      content: (
        <>
          <strong>{t("visitor.codeReviews")}</strong>{" "}
          {t("visitor.codeReviewContext")}{" "}
          <strong>{t("visitor.hardToFind")}</strong> {t("visitor.bugs")}
        </>
      ),
    },
    {
      id: "code-suggestions",
      content: (
        <>
          <strong>{t("visitor.codeSuggestions")}</strong>{" "}
          {t("visitor.validatedInSandboxesBeforeYouMerge")}
        </>
      ),
    },
    {
      id: "root-cause",
      content: (
        <>
          <strong>{t("visitor.rootCauseAnalysis")}</strong>{" "}
          {t("visitor.productionContext")}{" "}
          <Badge variant="secondary" className="bg-chart-1 text-chart-5">
            {t("visitor.requiresObservabilityPlus")}
          </Badge>
        </>
      ),
    },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle>{copyText("Ship faster & safer with Vercel Agent")}</CardTitle>
        <CardDescription>
          {copyText("Your use is subject to Vercel's")}{" "}
          <a href="#">{copyText("Public Beta Agreement")}</a> {copyText("and")}{" "}
          <a href="#">{copyText("AI Product Terms")}</a>.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <ItemGroup className="gap-0">
          {agentFeatures.map((feature) => (
            <Item key={feature.id} size="xs" className="px-0">
              <ItemMedia variant="icon" className="self-start">
                <IconPlaceholder
                  lucide="CheckCircle2Icon"
                  tabler="IconCircleCheckFilled"
                  hugeicons="CheckmarkCircle02Icon"
                  phosphor="CheckCircleIcon"
                  remixicon="RiCheckboxCircleLine"
                  className="size-5 fill-primary text-primary-foreground"
                />
              </ItemMedia>
              <ItemContent>
                <ItemTitle className="inline leading-relaxed font-normal text-muted-foreground *:[strong]:font-medium *:[strong]:text-foreground">
                  {feature.content}
                </ItemTitle>
              </ItemContent>
            </Item>
          ))}
        </ItemGroup>
        <Alert>
          <AlertDescription>
            {copyText("Pro teams get $100 in Vercel Agent trial credit for 2 weeks after activation.")} </AlertDescription>
        </Alert>
      </CardContent>
      <CardFooter className="justify-end gap-2">
        <Button variant="outline" className="style-sera:hidden">
          {copyText("Cancel")} </Button>
        <Button className="style-sera:w-full">{copyText("Enable with $100 credits")}</Button>
      </CardFooter>
    </Card>
  )
}
