"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Label } from "@/registry/new-york-v4/ui/label"
import { Textarea } from "@/registry/new-york-v4/ui/textarea"

export default function TextareaWithText() {
  const { t } = useTranslations()

  return (
    <div className="grid w-full gap-3">
      <Label htmlFor="message-2">{t("visitor.yourMessage2")}</Label>
      <Textarea placeholder="Type your message here." id="message-2" />
      <p className="text-sm text-muted-foreground">
        {t("visitor.yourMessageWillBeCopiedTo")}
      </p>
    </div>
  )
}
