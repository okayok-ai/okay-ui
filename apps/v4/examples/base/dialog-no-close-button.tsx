"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Button } from "@/styles/base-nova/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/styles/base-nova/ui/dialog"

export function DialogNoCloseButton() {
  const { t } = useTranslations()

  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>
        {t("examples.noCloseButton")}</DialogTrigger>
      <DialogContent showCloseButton={false}>
        <DialogHeader>
          <DialogTitle>{t("examples.noCloseButton")}</DialogTitle>
          <DialogDescription>
            {t("examples.noCloseDescription")}</DialogDescription>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  )
}
