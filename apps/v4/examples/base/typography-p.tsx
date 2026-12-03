"use client"

import { useCopy } from "@/lib/i18n/use-copy"
export function TypographyP() {
  const copyText = useCopy()

  return (
    <p className="leading-7 [&:not(:first-child)]:mt-6">
      {copyText("The king, seeing how much happier his subjects were, realized the error of his ways and repealed the joke tax.")}</p>
  )
}
