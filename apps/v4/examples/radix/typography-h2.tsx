"use client"

import { useCopy } from "@/lib/i18n/use-copy"
export function TypographyH2() {
  const copyText = useCopy()

  return (
    <h2 className="scroll-m-20 border-b pb-2 text-3xl font-semibold tracking-tight first:mt-0">
      {copyText("The People of the Kingdom")}</h2>
  )
}
