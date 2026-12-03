"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Button } from "@/styles/aria-nova/ui/button"
import {
  Sheet,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/styles/aria-nova/ui/sheet"

export default function SheetNoCloseButton() {
  const { t } = useTranslations()

  return (
    <SheetTrigger>
      <Button variant="outline">{t("examples.sheet.openSheet")}</Button>
      <Sheet showCloseButton={false}>
        <SheetHeader>
          <SheetTitle>{t("examples.noCloseButton")}</SheetTitle>
          <SheetDescription>
            {t("visitor.thisSheetDoesnTHaveA")}
          </SheetDescription>
        </SheetHeader>
      </Sheet>
    </SheetTrigger>
  )
}
