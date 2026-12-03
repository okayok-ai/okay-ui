"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Separator } from "@/registry/new-york-v4/ui/separator"

export default function SeparatorDemo() {
  const { t } = useTranslations()

  return (
    <div>
      <div className="space-y-1">
        <h4 className="text-sm leading-none font-medium">Radix Primitives</h4>
        <p className="text-sm text-muted-foreground">
          {t("visitor.anOpenSourceUiComponentLibrary")}
        </p>
      </div>
      <Separator className="my-4" />
      <div className="flex h-5 items-center space-x-4 text-sm">
        <div>{t("examples.separator.blog")}</div>
        <Separator orientation="vertical" />
        <div>{t("nav.docs")}</div>
        <Separator orientation="vertical" />
        <div>{t("examples.separator.source")}</div>
      </div>
    </div>
  )
}
