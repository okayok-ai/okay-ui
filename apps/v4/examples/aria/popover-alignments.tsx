"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Button } from "@/styles/aria-nova/ui/button"
import { Popover, PopoverTrigger } from "@/styles/aria-nova/ui/popover"

export function PopoverAlignments() {
  const { t } = useTranslations()

  return (
    <>
      <div className="flex gap-6">
        <PopoverTrigger>
          <Button variant="outline" size="sm">
            {t("ui.liveWaveform.start")}
          </Button>
          <Popover placement="bottom start" className="w-40">
            {t("visitor.alignedToStart")}
          </Popover>
        </PopoverTrigger>
        <PopoverTrigger>
          <Button variant="outline" size="sm">
            {t("visitor.center")}
          </Button>
          <Popover placement="bottom" className="w-40">
            {t("visitor.alignedToCenter")}
          </Popover>
        </PopoverTrigger>
        <PopoverTrigger>
          <Button variant="outline" size="sm">
            {t("visitor.end")}
          </Button>
          <Popover placement="bottom end" className="w-40">
            {t("visitor.alignedToEnd")}
          </Popover>
        </PopoverTrigger>
      </div>
    </>
  )
}
