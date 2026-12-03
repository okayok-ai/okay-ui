"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Input } from "@/registry/new-york-v4/ui/input"
import { Label } from "@/registry/new-york-v4/ui/label"

export default function InputWithText() {
  const { t } = useTranslations()

  return (
    <div className="grid w-full max-w-sm items-center gap-3">
      <Label htmlFor="email-2">{t("examples.email")}</Label>
      <Input type="email" id="email-2" placeholder="Email" />
      <p className="text-sm text-muted-foreground">{t("examples.typography.enterYourEmailAddress")}</p>
    </div>
  )
}
