"use client"

import { fillMessage } from "@/lib/i18n/messages"
import { useTranslations } from "@/lib/i18n/use-translations"
import { toast } from "sonner"

import { Button } from "@/styles/radix-nova/ui/button"

export function SonnerTypes() {
  const { t } = useTranslations()

  return (
    <div className="flex flex-wrap gap-2">
      <Button variant="outline" onClick={() => toast(t("visitor.eventHasBeenCreated"))}>
        {t("create.default")}</Button>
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
              loading: t("visitor.loading"),
              success: (data) => fillMessage(t("examples.toast.namedCreated"), { name: data.name }),
              error: t("examples.shared.error"),
            }
          )
        }}
      >
        {t("visitor.promise")}
      </Button>
    </div>
  )
}
