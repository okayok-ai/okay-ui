"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { toast } from "sonner"

import { Button } from "@/styles/radix-nova/ui/button"

export function SonnerDescription() {
  const { t } = useTranslations()

  return (
    <Button
      onClick={() =>
        toast(t("visitor.eventHasBeenCreated"), {
          description: "Monday, January 3rd at 6:00pm",
        })
      }
      variant="outline"
      className="w-fit"
    >
      {t("visitor.showToast")}
    </Button>
  )
}
