"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/styles/aria-nova/ui/alert-dialog"
import { Button } from "@/styles/aria-nova/ui/button"

export function AlertDialogSmall() {
  const { t } = useTranslations()

  return (
    <AlertDialogTrigger>
      <Button variant="outline">{t("examples.showDialog")}</Button>
      <AlertDialog size="sm">
        <AlertDialogHeader>
          <AlertDialogTitle>{t("examples.p19cc001a")}</AlertDialogTitle>
          <AlertDialogDescription>
            Do you want to allow the USB accessory to connect to this device?
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>{t("examples.p63da9603")}</AlertDialogCancel>
          <AlertDialogAction>{t("examples.p3ad0e369")}</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialog>
    </AlertDialogTrigger>
  )
}
