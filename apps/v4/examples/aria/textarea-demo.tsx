"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Textarea } from "@/styles/aria-nova/ui/textarea"

export default function TextareaDemo() {
  const { t } = useTranslations()
  return <Textarea placeholder={t("examples.textarea.typeYourMessageHere")} />
}
