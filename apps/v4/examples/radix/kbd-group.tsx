"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Kbd, KbdGroup } from "@/styles/radix-nova/ui/kbd"

export default function KbdGroupExample() {
  const { t } = useTranslations()
  return (
    <div className="flex flex-col items-center gap-4">
      <p className="text-sm text-muted-foreground">
        Use{" "}
        <KbdGroup>
          <Kbd>{t("examples.p6a23e34f")}</Kbd>
          <Kbd>{t("examples.pb3232479")}</Kbd>
        </KbdGroup>{" "}
        to open the command palette
      </p>
    </div>
  )
}
