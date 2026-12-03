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
