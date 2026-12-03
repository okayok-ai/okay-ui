"use client"

import { useCopy } from "@/lib/i18n/use-copy"
export function TypographyLead() {
  const copyText = useCopy()

  return (
    <p className="text-xl text-muted-foreground">
      {copyText("A modal dialog that interrupts the user with important content and expects a response.")}</p>
  )
}
