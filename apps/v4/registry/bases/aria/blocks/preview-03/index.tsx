"use client"


import { useCopy } from "@/lib/i18n/use-copy"
export default function Preview03() {
  const copyText = useCopy()

  return <div>{copyText("Preview 03")}</div>
}
