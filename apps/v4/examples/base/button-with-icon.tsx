"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { IconGitBranch, IconGitFork } from "@tabler/icons-react"

import { Button } from "@/styles/base-nova/ui/button"

export default function ButtonWithIcon() {
  const { t } = useTranslations()

  return (
    <div className="flex gap-2">
      <Button variant="outline">
        <IconGitBranch data-icon="inline-start" /> {t("visitor.newBranch")}
      </Button>
      <Button variant="outline">
        {t("visitor.fork")}
        <IconGitFork data-icon="inline-end" />
      </Button>
    </div>
  )
}
