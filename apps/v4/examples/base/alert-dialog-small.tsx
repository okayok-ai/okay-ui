"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/styles/base-nova/ui/alert-dialog"
import { Button } from "@/styles/base-nova/ui/button"

export function AlertDialogSmall() {
  const { t } = useTranslations()

  return (
    <AlertDialog>
      <AlertDialogTrigger
        render={<Button variant="outline">{t("examples.showDialog")}</Button>}
      />
      <AlertDialogContent size="sm">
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
      </AlertDialogContent>
    </AlertDialog>
  )
}
