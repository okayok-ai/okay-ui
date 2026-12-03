"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { BluetoothIcon } from "lucide-react"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/styles/aria-nova/ui/alert-dialog"
import { Button } from "@/styles/aria-nova/ui/button"

export function AlertDialogSmallWithMedia() {
  const { t } = useTranslations()

  return (
    <AlertDialogTrigger>
      <Button variant="outline">{t("examples.showDialog")}</Button>
      <AlertDialog size="sm">
        <AlertDialogHeader>
          <AlertDialogMedia>
            <BluetoothIcon />
          </AlertDialogMedia>
          <AlertDialogTitle>{t("homeCards.allowAccessory")}</AlertDialogTitle>
          <AlertDialogDescription>
            {t("visitor.doYouWantToAllowThe")}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>{t("homeCards.dontAllow")}</AlertDialogCancel>
          <AlertDialogAction>{t("homeCards.allow")}</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialog>
    </AlertDialogTrigger>
  )
}
