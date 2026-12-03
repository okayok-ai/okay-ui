"use client"

import { useCopy } from "@/lib/i18n/use-copy"
export function TypographyH1() {
  const copyText = useCopy()

  return (
    <h1 className="scroll-m-20 text-center text-4xl font-extrabold tracking-tight text-balance">
      {copyText("Taxing Laughter: The Joke Tax Chronicles")}</h1>
  )
}
