"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { ChevronDownIcon } from "@/registry/icons/__lucide__"
import { Button } from "@/styles/radix-nova/ui/button"
import { Card, CardContent } from "@/styles/radix-nova/ui/card"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/styles/radix-nova/ui/collapsible"

export function CollapsibleBasic() {
  const { t } = useTranslations()
  return (
    <Card className="mx-auto w-full max-w-sm">
      <CardContent>
        <Collapsible className="rounded-md data-[state=open]:bg-muted">
          <CollapsibleTrigger asChild>
            <Button variant="ghost" className="group w-full">
              Product details
              <ChevronDownIcon className="ml-auto group-data-[state=open]:rotate-180" />
            </Button>
          </CollapsibleTrigger>
          <CollapsibleContent className="flex flex-col items-start gap-2 p-2.5 pt-0 text-sm">
            <div>
              This panel can be expanded or collapsed to reveal additional
              content.
            </div>
            <Button size="xs">{t("examples.p378cbbf5")}</Button>
          </CollapsibleContent>
        </Collapsible>
      </CardContent>
    </Card>
  )
}
