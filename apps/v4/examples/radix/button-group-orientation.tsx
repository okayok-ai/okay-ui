"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { MinusIcon, PlusIcon } from "lucide-react"

import { Button } from "@/styles/radix-nova/ui/button"
import { ButtonGroup } from "@/styles/radix-nova/ui/button-group"

export default function ButtonGroupOrientation() {
  const { t } = useTranslations()
  return (
    <ButtonGroup
      orientation="vertical"
      aria-label={t("examples.buttonGroup.mediaControls")}
      className="h-fit"
    >
      <Button variant="outline" size="icon">
        <PlusIcon />
      </Button>
      <Button variant="outline" size="icon">
        <MinusIcon />
      </Button>
    </ButtonGroup>
  )
}
