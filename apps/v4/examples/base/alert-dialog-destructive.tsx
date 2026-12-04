"use client"

import { Trash2Icon } from "lucide-react"

import { useTranslations } from "@/lib/i18n/use-translations"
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
} from "@/styles/base-nova/ui/alert-dialog"
import { Button } from "@/styles/base-nova/ui/button"

export function AlertDialogDestructive() {
  const { t } = useTranslations()

  return (
    <AlertDialog>
      <AlertDialogTrigger
        render={
          <Button variant="destructive">
            {t("examples.alertDialog.deleteChat")}
          </Button>
        }
      />
      <AlertDialogContent size="sm">
        <AlertDialogHeader>
          <AlertDialogMedia className="bg-destructive/10 text-destructive dark:bg-destructive/20 dark:text-destructive">
            <Trash2Icon />
          </AlertDialogMedia>
          <AlertDialogTitle>
            {t("examples.alertDialog.deleteChat2")}
          </AlertDialogTitle>
          <AlertDialogDescription>
            {t("examples.alertDialog.deleteChatLead")}{" "}
            <a href="#">{t("examples.settings")}</a>{" "}
            {t("visitor.deleteAnyMemoriesSavedDuringThis")}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel variant="outline">
            {t("common.cancel")}
          </AlertDialogCancel>
          <AlertDialogAction variant="destructive">
            {t("examples.delete")}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
