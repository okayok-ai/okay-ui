"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Input } from "@/registry/new-york-v4/ui/input"
import { Label } from "@/registry/new-york-v4/ui/label"

export default function InputWithLabel() {
  const { t } = useTranslations()

  return (
    <div className="grid w-full max-w-sm items-center gap-3">
      <Label htmlFor="email">{t("examples.email")}</Label>
      <Input type="email" id="email" placeholder="Email" />
    </div>
  )
}
