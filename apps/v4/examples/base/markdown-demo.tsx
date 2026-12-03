"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Markdown } from "@/components/markdown"

export function MarkdownDemo() {
  const { t } = useTranslations()

  return (
    <div className="max-w-md">
      <Markdown>{t("examples.markdownSample")}</Markdown>
    </div>
  )
}
