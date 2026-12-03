"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { PlusIcon } from "lucide-react"

import { Button } from "@/registry/new-york-v4/ui/button"
import { ButtonGroup } from "@/registry/new-york-v4/ui/button-group"

export default function ButtonGroupSize() {
  const { t } = useTranslations()

  return (
    <div className="flex flex-col items-start gap-8">
      <ButtonGroup>
        <Button variant="outline" size="sm">
          {t("examples.small")}
        </Button>
        <Button variant="outline" size="sm">
          {t("examples.button")}
        </Button>
        <Button variant="outline" size="sm">
          {t("examples.shared.group")}
        </Button>
        <Button variant="outline" size="icon-sm">
          <PlusIcon />
        </Button>
      </ButtonGroup>
      <ButtonGroup>
        <Button variant="outline">{t("create.default")}</Button>
        <Button variant="outline">{t("examples.button")}</Button>
        <Button variant="outline">{t("examples.shared.group")}</Button>
        <Button variant="outline" size="icon">
          <PlusIcon />
        </Button>
      </ButtonGroup>
      <ButtonGroup>
        <Button variant="outline" size="lg">
          {t("examples.large")}
        </Button>
        <Button variant="outline" size="lg">
          {t("examples.button")}
        </Button>
        <Button variant="outline" size="lg">
          {t("examples.shared.group")}
        </Button>
        <Button variant="outline" size="icon-lg">
          <PlusIcon />
        </Button>
      </ButtonGroup>
    </div>
  )
}
