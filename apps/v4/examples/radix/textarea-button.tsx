"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Button } from "@/styles/radix-nova/ui/button"
import { Textarea } from "@/styles/radix-nova/ui/textarea"

export function TextareaButton() {
  const { t } = useTranslations()
  return (
    <div className="grid w-full gap-2">
      <Textarea placeholder={t("examples.textarea.typeYourMessageHere")} />
      <Button>{t("examples.textarea.sendMessage")}</Button>
    </div>
  )
}
