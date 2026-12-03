"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { BluetoothIcon } from "lucide-react"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/styles/radix-nova/ui/alert-dialog"
import { Button } from "@/styles/radix-nova/ui/button"

export function AlertDialogSmallWithMedia() {
  const { t } = useTranslations()

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="outline">{t("examples.showDialog")}</Button>
      </AlertDialogTrigger>

      <AlertDialogContent size="sm">
        <AlertDialogHeader>
          <AlertDialogMedia>
            <BluetoothIcon />
          </AlertDialogMedia>
          <AlertDialogTitle>{t("examples.p19cc001a")}</AlertDialogTitle>
          <AlertDialogDescription>
            Do you want to allow the USB accessory to connect to this device?
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>{t("examples.p63da9603")}</AlertDialogCancel>
          <AlertDialogAction>{t("examples.p3ad0e369")}</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
