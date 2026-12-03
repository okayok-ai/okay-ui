"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Button } from "@/styles/base-nova/ui/button"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/styles/base-nova/ui/popover"

export function PopoverAlignments() {
  const { t } = useTranslations()

  return (
    <>
      <div className="flex gap-6">
        <Popover>
          <PopoverTrigger render={<Button variant="outline" size="sm" />}>
            {t("ui.liveWaveform.start")}
          </PopoverTrigger>
          <PopoverContent align="start" className="w-40">
            {t("visitor.alignedToStart")}
          </PopoverContent>
        </Popover>
        <Popover>
          <PopoverTrigger render={<Button variant="outline" size="sm" />}>
            {t("visitor.center")}
          </PopoverTrigger>
          <PopoverContent align="center" className="w-40">
            {t("visitor.alignedToCenter")}
          </PopoverContent>
        </Popover>
        <Popover>
          <PopoverTrigger render={<Button variant="outline" size="sm" />}>
            {t("visitor.end")}
          </PopoverTrigger>
          <PopoverContent align="end" className="w-40">
            {t("visitor.alignedToEnd")}
          </PopoverContent>
        </Popover>
      </div>
    </>
  )
}
