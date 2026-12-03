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

export function DialogScrollableContent() {
  const { t } = useTranslations()

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">{t("examples.scrollableContent")}</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t("examples.scrollableContent")}</DialogTitle>
          <DialogDescription>
            {t("examples.scrollableDescription")}</DialogDescription>
        </DialogHeader>
        <div className="-mx-4 no-scrollbar max-h-[50vh] overflow-y-auto px-4">
          {Array.from({ length: 10 }).map((_, index) => (
            <p key={index} className="mb-4 leading-normal">
              {t("examples.placeholderParagraph")}
            </p>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  )
}
