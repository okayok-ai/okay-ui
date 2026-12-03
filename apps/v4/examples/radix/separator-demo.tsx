"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Separator } from "@/styles/radix-nova/ui/separator"

export default function SeparatorDemo() {
  const { t } = useTranslations()

  return (
    <div className="flex max-w-sm flex-col gap-4 text-sm">
      <div className="flex flex-col gap-1.5">
        <div className="leading-none font-medium">shadcn/ui</div>
        <div className="text-muted-foreground">
          {t("home.title")}
        </div>
      </div>
      <Separator />
      <div>
        {t("visitor.aSetOfBeautifullyDesignedComponents")}
      </div>
    </div>
  )
}
