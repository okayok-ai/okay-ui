"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { CircleFadingPlusIcon } from "lucide-react"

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

export function AlertDialogWithMedia() {
  const { t } = useTranslations()

  return (
    <AlertDialogTrigger>
      <Button variant="outline">{t("examples.shared.shareProject")}</Button>
      <AlertDialog>
        <AlertDialogHeader>
          <AlertDialogMedia>
            <CircleFadingPlusIcon />
          </AlertDialogMedia>
          <AlertDialogTitle>{t("examples.alertDialog.shareThisProject")}</AlertDialogTitle>
          <AlertDialogDescription>
            {t("visitor.anyoneWithTheLinkWillBe")}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>{t("common.cancel")}</AlertDialogCancel>
          <AlertDialogAction>{t("create.share")}</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialog>
    </AlertDialogTrigger>
  )
}
