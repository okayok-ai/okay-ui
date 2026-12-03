"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Button } from "@/styles/radix-nova/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/styles/radix-nova/ui/dialog"

export function DialogNoCloseButton() {
  const { t } = useTranslations()

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">{t("examples.noCloseButton")}</Button>
      </DialogTrigger>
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
