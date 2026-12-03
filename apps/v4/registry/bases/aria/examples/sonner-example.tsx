"use client"

import { useTranslations } from "@/lib/i18n/use-translations"

import { toast } from "sonner"

import {
  Example,
  ExampleWrapper,
} from "@/registry/bases/aria/components/example"
import { Button } from "@/registry/bases/aria/ui/button"

export default function SonnerExample() {
  return (
    <ExampleWrapper>
      <SonnerBasic />
      <SonnerWithDescription />
    </ExampleWrapper>
  )
}

function SonnerBasic() {
  const { t } = useTranslations()
  return (
    <Example title={t("visitor.basic")} className="items-center justify-center">
      <Button
        onPress={() => toast(t("examples.toast.eventCreated"))}
        variant="outline"
        className="w-fit"
      >
        {t("visitor.showToast")}
      </Button>
    </Example>
  )
}

function SonnerWithDescription() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.section.s006")} className="items-center justify-center">
      <Button
        onPress={() =>
          toast(t("examples.toast.eventCreated"), {
            description: "Monday, January 3rd at 6:00pm",
          })
        }
        variant="outline"
        className="w-fit"
      >
        {t("visitor.showToast")}
      </Button>
    </Example>
  )
}
