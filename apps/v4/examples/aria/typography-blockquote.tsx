"use client"

import { useCopy } from "@/lib/i18n/use-copy"
export function TypographyBlockquote() {
  const copyText = useCopy()

  return (
    <blockquote className="mt-6 border-l-2 pl-6 italic">
      {copyText("\"After all,\" he said, \"everyone enjoys a good joke, so it's only fair that they should pay for the privilege.\"")}</blockquote>
  )
}
