"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Button } from "@/styles/radix-nova/ui/button"
import { Textarea } from "@/styles/radix-nova/ui/textarea"

export function TextareaButton() {
  const { t } = useTranslations()
  return (
    <div className="grid w-full gap-2">
      <Textarea placeholder={t("examples.p70bccb10")} />
      <Button>{t("examples.pc70a890d")}</Button>
    </div>
  )
}
