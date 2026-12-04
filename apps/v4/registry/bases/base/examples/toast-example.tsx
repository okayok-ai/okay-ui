"use client"

import { fillMessage } from "@/lib/i18n/messages"
import { useTranslations } from "@/lib/i18n/use-translations"

import {
  Example,
  ExampleWrapper,
} from "@/registry/bases/base/components/example"
import { Button } from "@/registry/bases/base/ui/button"
import { toast } from "@/registry/bases/base/ui/toast"

export default function ToastExample() {
  return (
    <ExampleWrapper>
      <ToastBasic />
      <ToastWithAction />
      <ToastPromise />
    </ExampleWrapper>
  )
}

function ToastBasic() {
  const { t } = useTranslations()
  return (
    <Example title={t("visitor.basic")} className="items-center justify-center">
      <Button
        variant="outline"
        className="w-fit"
        onClick={() =>
          toast.add({
            title: t("examples.toast.eventCreatedShort"),
            description: "Sunday, December 3 at 9:00 AM",
          })
        }
      >
        {t("visitor.showToast")}
      </Button>
    </Example>
  )
}

function ToastWithAction() {
  const { t } = useTranslations()
  function showToast() {
    const id = toast.add({
      title: t("examples.toast.eventCreatedShort"),
      description: t("examples.toast.undoAction"),
      actionProps: {
        children: t("create.undo"),
        onClick() {
          toast.close(id)
          toast.add({
            description: t("examples.toast.eventUndone"),
          })
        },
      },
    })
  }

  return (
    <Example title={t("examples.heading.tail8")} className="items-center justify-center">
      <Button variant="outline" className="w-fit" onClick={showToast}>
        {t("visitor.showToast")}
      </Button>
    </Example>
  )
}

function ToastPromise() {
  const { t } = useTranslations()
  function showToast() {
    toast.promise(
      new Promise<{ name: string }>((resolve) => {
        window.setTimeout(() => resolve({ name: t("examples.toast.eventName") }), 2000)
      }),
      {
        loading: t("examples.toast.creatingEvent"),
        success: (data) =>
          fillMessage(t("examples.toast.namedCreated"), { name: data.name }),
        error: t("examples.toast.couldNotCreate"),
      }
    )
  }

  return (
    <Example title={t("visitor.promise")} className="items-center justify-center">
      <Button variant="outline" className="w-fit" onClick={showToast}>
        {t("visitor.createEvent")}
      </Button>
    </Example>
  )
}
