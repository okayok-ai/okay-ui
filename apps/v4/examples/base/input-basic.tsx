"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Input } from "@/styles/base-nova/ui/input"

export function InputBasic() {
  const { t } = useTranslations()
  return <Input placeholder={t("examples.input.enterText")} />
}
