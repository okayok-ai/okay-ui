"use client"

import { useCopy } from "@/lib/i18n/use-copy"
export function TypographyH3() {
  const copyText = useCopy()

  return (
    <h3 className="scroll-m-20 text-2xl font-semibold tracking-tight">
      {copyText("The Joke Tax")}</h3>
  )
}
