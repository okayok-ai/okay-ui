"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { IconPlus } from "@tabler/icons-react"

import { Button } from "@/registry/new-york-v4/ui/button"
import {
  ButtonGroup,
  ButtonGroupSeparator,
} from "@/registry/new-york-v4/ui/button-group"

export default function ButtonGroupSplit() {
  const { t } = useTranslations()

  return (
    <ButtonGroup>
      <Button variant="secondary">{t("examples.button")}</Button>
      <ButtonGroupSeparator />
      <Button size="icon" variant="secondary">
        <IconPlus />
      </Button>
    </ButtonGroup>
  )
}
