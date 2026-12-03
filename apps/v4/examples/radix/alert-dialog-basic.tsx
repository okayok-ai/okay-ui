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
} from "@/styles/radix-nova/ui/alert-dialog"
import { Button } from "@/styles/radix-nova/ui/button"

export function AlertDialogBasic() {
  const { t } = useTranslations()

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="outline">{t("examples.showDialog")}</Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{t("examples.sure")}</AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. This will permanently delete your
            account and remove your data from our servers.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>{t("examples.cancel")}</AlertDialogCancel>
          <AlertDialogAction>{t("examples.continue")}</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
