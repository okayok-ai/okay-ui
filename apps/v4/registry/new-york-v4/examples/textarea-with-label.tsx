"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Label } from "@/registry/new-york-v4/ui/label"
import { Textarea } from "@/registry/new-york-v4/ui/textarea"

export default function TextareaWithLabel() {
  const { t } = useTranslations()

  return (
    <div className="grid w-full gap-3">
      <Label htmlFor="message">{t("visitor.yourMessage")}</Label>
      <Textarea placeholder="Type your message here." id="message" />
    </div>
  )
}
