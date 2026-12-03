"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Button } from "@/registry/new-york-v4/ui/button"
import {
  ButtonGroup,
  ButtonGroupSeparator,
} from "@/registry/new-york-v4/ui/button-group"

export default function ButtonGroupSeparatorDemo() {
  const { t } = useTranslations()

  return (
    <ButtonGroup>
      <Button variant="secondary" size="sm">
        {t("common.copy")}
      </Button>
      <ButtonGroupSeparator />
      <Button variant="secondary" size="sm">
        {t("examples.shared.paste")}
      </Button>
    </ButtonGroup>
  )
}
