"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import Link from "next/link"

import { Button } from "@/styles/radix-nova/ui/button"

export default function ButtonAsChild() {
  const { t } = useTranslations()
  return (
    <Button asChild>
      <Link href="/login">{t("examples.p4e5a2893")}</Link>
    </Button>
  )
}
