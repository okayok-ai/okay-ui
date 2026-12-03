"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Button } from "@/registry/new-york-v4/ui/button"
import { Textarea } from "@/registry/new-york-v4/ui/textarea"

export default function TextareaWithButton() {
  const { t } = useTranslations()

  return (
    <div className="grid w-full gap-2">
      <Textarea placeholder="Type your message here." />
      <Button>{t("examples.textarea.sendMessage")}</Button>
    </div>
  )
}
