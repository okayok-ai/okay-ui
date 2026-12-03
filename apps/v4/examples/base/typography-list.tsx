"use client"

import { useCopy } from "@/lib/i18n/use-copy"
export function TypographyList() {
  const copyText = useCopy()

  return (
    <ul className="my-6 ml-6 list-disc [&>li]:mt-2">
      <li>{copyText("1st level of puns: 5 gold coins")}</li>
      <li>{copyText("2nd level of jokes: 10 gold coins")}</li>
      <li>{copyText("3rd level of one-liners : 20 gold coins")}</li>
    </ul>
  )
}
