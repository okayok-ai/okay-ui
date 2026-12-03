"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import * as React from "react"
import { ChevronsUpDown } from "lucide-react"

import { Button } from "@/styles/aria-nova/ui/button"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/styles/aria-nova/ui/collapsible"

export default function CollapsibleDemo() {
  const { t } = useTranslations()

  const [isOpen, setIsOpen] = React.useState(false)

  return (
    <Collapsible
      isExpanded={isOpen}
      onExpandedChange={setIsOpen}
      className="flex w-[350px] flex-col gap-2"
    >
      <div className="flex items-center justify-between gap-4 px-4">
        <h4 className="text-sm font-semibold">{t("examples.pbceec8c3")}</h4>
        <Button slot="trigger" variant="ghost" size="icon" className="size-8">
          <ChevronsUpDown />
          <span className="sr-only">{t("examples.p5a92314c")}</span>
        </Button>
      </div>
      <div className="flex items-center justify-between rounded-md border px-4 py-2 text-sm">
        <span className="text-muted-foreground">{t("examples.status")}</span>
        <span className="font-medium">{t("examples.pdec6e329")}</span>
      </div>
      <CollapsibleContent>
        <div className="flex flex-col gap-2">
          <div className="rounded-md border px-4 py-2 text-sm">
            <p className="font-medium">{t("examples.pb3854a10")}</p>
            <p className="text-muted-foreground">
              100 Market St, San Francisco
            </p>
          </div>
          <div className="rounded-md border px-4 py-2 text-sm">
            <p className="font-medium">{t("examples.p44d25b5d")}</p>
            <p className="text-muted-foreground">2x Studio Headphones</p>
          </div>
        </div>
      </CollapsibleContent>
    </Collapsible>
  )
}
