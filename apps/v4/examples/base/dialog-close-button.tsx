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
import { Input } from "@/styles/base-nova/ui/input"
import { Label } from "@/styles/base-nova/ui/label"

export function DialogCloseButton() {
  const { t } = useTranslations()

  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>{t("examples.share")}</DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{t("examples.shareLink")}</DialogTitle>
          <DialogDescription>
            {t("examples.shareDescription")}</DialogDescription>
        </DialogHeader>
        <div className="flex items-center gap-2">
          <div className="grid flex-1 gap-2">
            <Label htmlFor="link" className="sr-only">
              {t("examples.link")}</Label>
            <Input
              id="link"
              defaultValue="/docs/installation"
              readOnly
            />
          </div>
        </div>
        <DialogFooter className="sm:justify-start">
          <DialogClose render={<Button type="button" />}>{t("examples.close")}</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
