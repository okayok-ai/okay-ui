"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Button } from "@/styles/radix-nova/ui/button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/styles/radix-nova/ui/sheet"

export default function SheetNoCloseButton() {
  const { t } = useTranslations()

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline">{t("examples.sheet.openSheet")}</Button>
      </SheetTrigger>
      <SheetContent showCloseButton={false}>
        <SheetHeader>
          <SheetTitle>{t("examples.noCloseButton")}</SheetTitle>
          <SheetDescription>
            {t("visitor.thisSheetDoesnTHaveA")}
          </SheetDescription>
        </SheetHeader>
      </SheetContent>
    </Sheet>
  )
}
