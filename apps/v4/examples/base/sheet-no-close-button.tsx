"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Button } from "@/styles/base-nova/ui/button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/styles/base-nova/ui/sheet"

export default function SheetNoCloseButton() {
  const { t } = useTranslations()

  return (
    <Sheet>
      <SheetTrigger render={<Button variant="outline" />}>
        {t("examples.sheet.openSheet")}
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
