"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Button } from "@/styles/aria-nova/ui/button"
import {
  Popover,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/styles/aria-nova/ui/popover"

export function PopoverBasic() {
  const { t } = useTranslations()

  return (
    <PopoverTrigger>
      <Button variant="outline">{t("examples.p3979cd24")}</Button>
      <Popover placement="bottom start">
        <PopoverHeader>
          <PopoverTitle>{t("examples.dimensions")}</PopoverTitle>
          <PopoverDescription>
            Set the dimensions for the layer.
          </PopoverDescription>
        </PopoverHeader>
      </Popover>
    </PopoverTrigger>
  )
}
