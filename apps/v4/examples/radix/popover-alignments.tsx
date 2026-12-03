"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Button } from "@/styles/radix-nova/ui/button"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/styles/radix-nova/ui/popover"

export function PopoverAlignments() {
  const { t } = useTranslations()

  return (
    <div className="flex gap-6">
      <Popover>
        <PopoverTrigger asChild>
          <Button variant="outline" size="sm">
            {t("ui.liveWaveform.start")}
          </Button>
        </PopoverTrigger>
        <PopoverContent align="start" className="w-40">
          {t("visitor.alignedToStart")}
        </PopoverContent>
      </Popover>
      <Popover>
        <PopoverTrigger asChild>
          <Button variant="outline" size="sm">
            {t("visitor.center")}
          </Button>
        </PopoverTrigger>
        <PopoverContent align="center" className="w-40">
          {t("visitor.alignedToCenter")}
        </PopoverContent>
      </Popover>
      <Popover>
        <PopoverTrigger asChild>
          <Button variant="outline" size="sm">
            {t("visitor.end")}
          </Button>
        </PopoverTrigger>
        <PopoverContent align="end" className="w-40">
          {t("visitor.alignedToEnd")}
        </PopoverContent>
      </Popover>
    </div>
  )
}
