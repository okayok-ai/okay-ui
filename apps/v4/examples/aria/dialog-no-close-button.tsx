"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Button } from "@/styles/aria-nova/ui/button"
import {
  Dialog,
  DialogClose,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/styles/aria-nova/ui/dialog"

export function DialogNoCloseButton() {
  const { t } = useTranslations()

  return (
    <DialogTrigger>
      <Button variant="outline">{t("examples.noCloseButton")}</Button>
      <Dialog showCloseButton={false}>
        <DialogHeader>
          <DialogTitle>{t("examples.noCloseButton")}</DialogTitle>
          <DialogDescription>
            {t("examples.noCloseDescription")}</DialogDescription>
        </DialogHeader>
      </Dialog>
    </DialogTrigger>
  )
}
