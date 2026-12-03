"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { ArrowUpRightIcon, FolderIcon } from "lucide-react"

import { Button } from "@/styles/radix-nova/ui/button"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/styles/radix-nova/ui/empty"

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
          <Button asChild>
            <a href="#">{t("examples.empty.createProject2")}</a>
          </Button>
          <Button variant="outline">{t("examples.empty.importProject")}</Button>
        </div>
        <Button variant="link" asChild className="text-muted-foreground">
          <a href="#">
            {t("examples.learnMore")}<ArrowUpRightIcon />
          </a>
        </Button>
      </EmptyContent>
    </Empty>
  )
}
