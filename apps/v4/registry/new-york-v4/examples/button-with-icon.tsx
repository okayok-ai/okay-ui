"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { IconGitBranch } from "@tabler/icons-react"

import { Button } from "@/registry/new-york-v4/ui/button"

export default function ButtonWithIcon() {
  const { t } = useTranslations()

  return (
    <Button variant="outline" size="sm">
      <IconGitBranch /> {t("visitor.newBranch")}
    </Button>
  )
}
