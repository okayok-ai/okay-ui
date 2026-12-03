"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Button } from "@/styles/radix-nova/ui/button"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/styles/radix-nova/ui/popover"

export function PopoverBasic() {
  const { t } = useTranslations()

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline">{t("examples.shared.openPopover")}</Button>
      </PopoverTrigger>
      <PopoverContent align="start">
        <PopoverHeader>
          <PopoverTitle>{t("examples.dimensions")}</PopoverTitle>
          <PopoverDescription>
            {t("visitor.setTheDimensionsForTheLayer")}
          </PopoverDescription>
        </PopoverHeader>
      </PopoverContent>
    </Popover>
  )
}
