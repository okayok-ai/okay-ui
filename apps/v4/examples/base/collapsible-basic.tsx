"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { ChevronDownIcon } from "@/registry/icons/__lucide__"
import { Button } from "@/styles/base-nova/ui/button"
import { Card, CardContent } from "@/styles/base-nova/ui/card"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/styles/base-nova/ui/collapsible"

export function CollapsibleBasic() {
  const { t } = useTranslations()
  return (
    <Card className="mx-auto w-full max-w-sm">
      <CardContent>
        <Collapsible className="rounded-md data-open:bg-muted">
          <CollapsibleTrigger
            render={<Button variant="ghost" className="w-full" />}
          >
            {t("visitor.productDetails")}
            <ChevronDownIcon className="ml-auto group-data-panel-open/button:rotate-180" />
          </CollapsibleTrigger>
          <CollapsibleContent className="flex flex-col items-start gap-2 p-2.5 pt-0 text-sm">
            <div>
              {t("visitor.thisPanelCanBeExpandedOr")}
            </div>
            <Button size="xs">{t("examples.collapsible.learnMore")}</Button>
          </CollapsibleContent>
        </Collapsible>
      </CardContent>
    </Card>
  )
}
