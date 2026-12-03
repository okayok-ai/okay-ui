"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { ArrowUpRightIcon, FolderIcon } from "lucide-react"

import { Button, LinkButton } from "@/styles/aria-nova/ui/button"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/styles/aria-nova/ui/empty"

export function EmptyInCard() {
  const { t } = useTranslations()

  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <FolderIcon />
        </EmptyMedia>
        <EmptyTitle>{t("examples.empty.noProjectsYet")}</EmptyTitle>
        <EmptyDescription>
          {t("visitor.youHavenTCreatedAnyProjects")}
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <div className="flex gap-2">
          <LinkButton href="#">{t("examples.empty.createProject2")}</LinkButton>
          <Button variant="outline">{t("examples.empty.importProject")}</Button>
        </div>
        <LinkButton href="#" variant="link" className="text-muted-foreground">
          {t("examples.learnMore")}<ArrowUpRightIcon />
        </LinkButton>
      </EmptyContent>
    </Empty>
  )
}
