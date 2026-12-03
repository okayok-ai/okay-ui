"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Kbd, KbdGroup } from "@/registry/new-york-v4/ui/kbd"

export default function KbdDemo() {
  const { t } = useTranslations()

  return (
    <div className="flex flex-col items-center gap-4">
      <KbdGroup>
        <Kbd>⌘</Kbd>
        <Kbd>⇧</Kbd>
        <Kbd>⌥</Kbd>
        <Kbd>⌃</Kbd>
      </KbdGroup>
      <KbdGroup>
        <Kbd>{t("examples.shared.ctrl")}</Kbd>
        <span>+</span>
        <Kbd>B</Kbd>
      </KbdGroup>
    </div>
  )
}
