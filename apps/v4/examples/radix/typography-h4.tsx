"use client"

import { useCopy } from "@/lib/i18n/use-copy"
export function TypographyH4() {
  const copyText = useCopy()

  return (
    <h4 className="scroll-m-20 text-xl font-semibold tracking-tight">
      {copyText("People stopped telling jokes")}</h4>
  )
}
