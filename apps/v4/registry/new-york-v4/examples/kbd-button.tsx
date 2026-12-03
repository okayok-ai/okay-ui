"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Button } from "@/registry/new-york-v4/ui/button"
import { Kbd } from "@/registry/new-york-v4/ui/kbd"

export default function KbdButton() {
  const { t } = useTranslations()

  return (
    <div className="flex flex-wrap items-center gap-4">
      <Button variant="outline" size="sm" className="pr-2">
        {t("examples.card.accept")} <Kbd>⏎</Kbd>
      </Button>
      <Button variant="outline" size="sm" className="pr-2">
        {t("common.cancel")} <Kbd>Esc</Kbd>
      </Button>
    </div>
  )
}
