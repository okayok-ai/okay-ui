import Link from "next/link"
import { ArrowRightIcon } from "lucide-react"

import { getTranslator } from "@/lib/i18n/get-translator"
import { Badge } from "@/registry/new-york-v4/ui/badge"

export async function Announcement() {
  const { t } = await getTranslator()

  return (
    <Badge asChild variant="secondary" className="bg-muted">
      <Link href="/docs/changelog">
        {t("common.announcement")} <ArrowRightIcon />
      </Link>
    </Badge>
  )
}
