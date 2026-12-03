"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Button } from "@/styles/ui-sdk-nova/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/styles/ui-sdk-nova/ui/dialog"

export function DialogDemo() {
  const { t } = useTranslations()
  return (
    <Dialog>
      <form>
        <DialogTrigger render={<Button variant="outline" />}>
          {t("examples.openDialog")}
        </DialogTrigger>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>{t("examples.editProfile")}</DialogTitle>
            <DialogDescription>
              {t("examples.profileDescription")}
            </DialogDescription>
          </DialogHeader>
          <div className="flex flex-col gap-4">
            <label className="flex flex-col gap-2 text-sm font-medium">
              {t("examples.name")}
              <input
                name="name"
                defaultValue="Pedro Duarte"
                className="h-8 rounded-lg border border-input bg-transparent px-2.5 text-sm font-normal outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
              />
            </label>
            <label className="flex flex-col gap-2 text-sm font-medium">
              {t("examples.username")}
              <input
                name="username"
                defaultValue="@peduarte"
                className="h-8 rounded-lg border border-input bg-transparent px-2.5 text-sm font-normal outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
              />
            </label>
          </div>
          <DialogFooter>
            <DialogClose render={<Button variant="outline" />}>
              {t("common.cancel")}
            </DialogClose>
            <Button type="submit">{t("examples.saveChanges")}</Button>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  )
}
