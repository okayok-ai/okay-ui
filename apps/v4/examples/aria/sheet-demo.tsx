"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Button } from "@/styles/aria-nova/ui/button"
import { Input } from "@/styles/aria-nova/ui/input"
import { Label } from "@/styles/aria-nova/ui/label"
import {
  Sheet,
  SheetClose,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/styles/aria-nova/ui/sheet"

export default function SheetDemo() {
  const { t } = useTranslations()

  return (
    <SheetTrigger>
      <Button variant="outline">{t("examples.open")}</Button>
      <Sheet>
        <SheetHeader>
          <SheetTitle>{t("examples.editProfile")}</SheetTitle>
          <SheetDescription>
            {t("examples.profileDescription")}</SheetDescription>
        </SheetHeader>
        <div className="grid flex-1 auto-rows-min gap-6 px-4">
          <div className="grid gap-3">
            <Label htmlFor="sheet-demo-name">{t("examples.name")}</Label>
            <Input id="sheet-demo-name" defaultValue="Pedro Duarte" />
          </div>
          <div className="grid gap-3">
            <Label htmlFor="sheet-demo-username">{t("examples.username")}</Label>
            <Input id="sheet-demo-username" defaultValue="@peduarte" />
          </div>
        </div>
        <SheetFooter>
          <Button type="submit">{t("examples.saveChanges")}</Button>
          <SheetClose variant="outline">{t("examples.close")}</SheetClose>
        </SheetFooter>
      </Sheet>
    </SheetTrigger>
  )
}
