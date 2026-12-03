"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Input } from "@/registry/new-york-v4/ui/input"
import { Label } from "@/registry/new-york-v4/ui/label"

export default function InputFile() {
  const { t } = useTranslations()

  return (
    <div className="grid w-full max-w-sm items-center gap-3">
      <Label htmlFor="picture">{t("examples.input.picture")}</Label>
      <Input id="picture" type="file" />
    </div>
  )
}
