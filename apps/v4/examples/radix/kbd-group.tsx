"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Kbd, KbdGroup } from "@/styles/radix-nova/ui/kbd"

export default function KbdGroupExample() {
  const { t } = useTranslations()
  return (
    <div className="flex flex-col items-center gap-4">
      <p className="text-sm text-muted-foreground">
        {t("examples.kbdGroup.use")}{" "}
        <KbdGroup>
          <Kbd>{t("examples.kbd.ctrlB")}</Kbd>
          <Kbd>{t("examples.kbd.ctrlK")}</Kbd>
        </KbdGroup>{" "}
        {t("examples.kbdGroup.toOpenCommandPalette")}
      </p>
    </div>
  )
}
