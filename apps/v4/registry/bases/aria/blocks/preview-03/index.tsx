"use client"

import { useTranslations } from "@/lib/i18n/use-translations"


import { useCopy } from "@/lib/i18n/use-copy"
export default function Preview03() {
  const { t } = useTranslations()

  const copyText = useCopy()

  return <div>{copyText("Preview 03")}</div>
}
