"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Button } from "@/styles/base-nova/ui/button"
import { Input } from "@/styles/base-nova/ui/input"
import { Label } from "@/styles/base-nova/ui/label"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/styles/base-nova/ui/sheet"

export default function SheetDemo() {
  const { t } = useTranslations()

  return (
    <Sheet>
      <SheetTrigger render={<Button variant="outline" />}>{t("examples.open")}</SheetTrigger>
      <SheetContent>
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
          <SheetClose render={<Button variant="outline" />}>{t("examples.close")}</SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
