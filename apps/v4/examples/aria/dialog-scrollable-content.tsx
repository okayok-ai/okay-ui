"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Button } from "@/styles/aria-nova/ui/button"
import {
  Dialog,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/styles/aria-nova/ui/dialog"

export function DialogScrollableContent() {
  const { t } = useTranslations()

  return (
    <DialogTrigger>
      <Button variant="outline">{t("examples.scrollableContent")}</Button>
      <Dialog>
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
      </Dialog>
    </DialogTrigger>
  )
}
