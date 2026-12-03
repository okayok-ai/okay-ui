"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Separator } from "@/styles/radix-nova/ui/separator"

export function SeparatorMenu() {
  const { t } = useTranslations()

  return (
    <div className="flex items-center gap-2 text-sm md:gap-4">
      <div className="flex flex-col gap-1">
        <span className="font-medium">{t("examples.settings")}</span>
        <span className="text-xs text-muted-foreground">
          {t("visitor.managePreferences")}
        </span>
      </div>
      <Separator orientation="vertical" />
      <div className="flex flex-col gap-1">
        <span className="font-medium">{t("examples.account")}</span>
        <span className="text-xs text-muted-foreground">
          {t("visitor.profileSecurity")}
        </span>
      </div>
      <Separator orientation="vertical" className="hidden md:block" />
      <div className="hidden flex-col gap-1 md:flex">
        <span className="font-medium">{t("examples.shared.help")}</span>
        <span className="text-xs text-muted-foreground">{t("examples.separator.supportAndDocs")}</span>
      </div>
    </div>
  )
}
