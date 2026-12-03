"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { toast } from "sonner"

import { Button } from "@/registry/new-york-v4/ui/button"

export default function SonnerTypes() {
  const { t } = useTranslations()

  return (
    <div className="flex flex-wrap gap-2">
      <Button variant="outline" onClick={() => toast(t("visitor.eventHasBeenCreated"))}>
        {t("create.default")}
      </Button>
      <Button
        variant="outline"
        onClick={() => toast.success(t("visitor.eventHasBeenCreated"))}
      >
        {t("visitor.success")}
      </Button>
      <Button
        variant="outline"
        onClick={() =>
          toast.info(t("visitor.beAtTheArea10Minutes"))
        }
      >
        {t("examples.inputGroup.info")}
      </Button>
      <Button
        variant="outline"
        onClick={() =>
          toast.warning(t("visitor.eventStartTimeCannotBeEarlier"))
        }
      >
        {t("ui.observabilityCard.warning")}
      </Button>
      <Button
        variant="outline"
        onClick={() => toast.error(t("visitor.eventHasNotBeenCreated"))}
      >
        {t("examples.shared.error")}
      </Button>
      <Button
        variant="outline"
        onClick={() => {
          toast.promise<{ name: string }>(
            () =>
              new Promise((resolve) =>
                setTimeout(() => resolve({ name: "Event" }), 2000)
              ),
            {
              loading: "Loading...",
              success: (data) => `${data.name} has been created`,
              error: "Error",
            }
          )
        }}
      >
        {t("visitor.promise")}
      </Button>
    </div>
  )
}
