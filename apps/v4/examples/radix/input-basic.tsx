"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Input } from "@/styles/radix-nova/ui/input"

export function InputBasic() {
  const { t } = useTranslations()
  return <Input placeholder={t("examples.input.enterText")} />
}
