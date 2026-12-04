import { type Metadata } from "next"

import { getTranslator } from "@/lib/i18n/get-translator"

import { RtlComponents } from "./components"

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getTranslator()

  return {
    title: t("nav.rtl"),
    description: t("visitor.rtlPageDescription"),
  }
}

export function RtlPage() {
  return <RtlComponents />
}

export default RtlPage
