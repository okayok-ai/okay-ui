"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { toast } from "sonner"

import { Button } from "@/styles/radix-nova/ui/button"

export function SonnerPosition() {
  const { t } = useTranslations()

  return (
    <div className="flex flex-wrap justify-center gap-2">
      <Button
        variant="outline"
        onClick={() =>
          toast(t("visitor.eventHasBeenCreated"), { position: "top-left" })
        }
      >
        Top Left
      </Button>
      <Button
        variant="outline"
        onClick={() =>
          toast(t("visitor.eventHasBeenCreated"), { position: "top-center" })
        }
      >
        Top Center
      </Button>
      <Button
        variant="outline"
        onClick={() =>
          toast(t("visitor.eventHasBeenCreated"), { position: "top-right" })
        }
      >
        Top Right
      </Button>
      <Button
        variant="outline"
        onClick={() =>
          toast(t("visitor.eventHasBeenCreated"), { position: "bottom-left" })
        }
      >
        Bottom Left
      </Button>
      <Button
        variant="outline"
        onClick={() =>
          toast(t("visitor.eventHasBeenCreated"), { position: "bottom-center" })
        }
      >
        Bottom Center
      </Button>
      <Button
        variant="outline"
        onClick={() =>
          toast(t("visitor.eventHasBeenCreated"), { position: "bottom-right" })
        }
      >
        Bottom Right
      </Button>
    </div>
  )
}
