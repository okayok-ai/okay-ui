"use client"

import { fillMessage } from "@/lib/i18n/messages"
import { useTranslations } from "@/lib/i18n/use-translations"
import { Button } from "@/styles/base-nova/ui/button"
import { toast } from "@/styles/base-nova/ui/toast"

export function ToastPromise() {
  const { t } = useTranslations()

  function showToast() {
    toast.promise(
      new Promise<{ name: string }>((resolve) => {
        window.setTimeout(() => resolve({ name: "Event" }), 2000)
      }),
      {
        loading: t("examples.toast.creatingEvent"),
        success: (data) => fillMessage(t("examples.toast.namedCreatedShort"), { name: data.name }),
        error: t("examples.toast.couldNotCreateEvent"),
      }
    )
  }

  return (
    <Button variant="outline" onClick={showToast}>
      {t("visitor.createEvent")}
    </Button>
  )
}
