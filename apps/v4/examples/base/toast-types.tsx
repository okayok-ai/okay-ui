"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Button } from "@/styles/base-nova/ui/button"
import { toast } from "@/styles/base-nova/ui/toast"

export function ToastTypes() {
  const { t } = useTranslations()

  return (
    <div className="flex flex-wrap gap-2">
      <Button
        variant="outline"
        onClick={() => toast.add({ description: t("examples.toast.eventCreated") })}
      >
        {t("create.default")}</Button>
      <Button
        variant="outline"
        onClick={() =>
          toast.add({
            type: "success",
            description: t("examples.toast.eventCreated"),
          })
        }
      >
        {t("visitor.success")}
      </Button>
      <Button
        variant="outline"
        onClick={() =>
          toast.add({
            type: "info",
            description: t("examples.toast.arriveEarly"),
          })
        }
      >
        {t("examples.inputGroup.info")}
      </Button>
      <Button
        variant="outline"
        onClick={() =>
          toast.add({
            type: "warning",
            description: t("examples.toast.notBefore"),
          })
        }
      >
        {t("ui.observabilityCard.warning")}
      </Button>
      <Button
        variant="outline"
        onClick={() =>
          toast.add({
            type: "error",
            description: t("examples.toast.couldNotCreate"),
            priority: "high",
          })
        }
      >
        {t("examples.shared.error")}
      </Button>
    </div>
  )
}
