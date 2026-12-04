"use client"

import { toast } from "sonner"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Button } from "@/registry/new-york-v4/ui/button"

export default function SonnerDemo() {
  const { t } = useTranslations()

  return (
    <Button
      variant="outline"
      onClick={() =>
        toast(t("visitor.eventHasBeenCreated"), {
          description: "Sunday, December 03, 2023 at 9:00 AM",
          action: {
            label: t("create.undo"),
            onClick: () => console.log("Undo"),
          },
        })
      }
    >
      {t("visitor.showToast")}
    </Button>
  )
}
