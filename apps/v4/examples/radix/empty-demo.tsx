"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { IconFolderCode } from "@tabler/icons-react"
import { ArrowUpRightIcon } from "lucide-react"

import { Button } from "@/styles/radix-nova/ui/button"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/styles/radix-nova/ui/empty"

export default function EmptyDemo() {
  const { t } = useTranslations()
  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <IconFolderCode />
        </EmptyMedia>
        <EmptyTitle>{t("examples.empty.noProjectsYet2")}</EmptyTitle>
        <EmptyDescription>
          {t("visitor.youHavenTCreatedAnyProjects")}
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent className="flex-row justify-center gap-2">
        <Button>{t("examples.empty.createProject")}</Button>
        <Button variant="outline">{t("examples.empty.importProject2")}</Button>
      </EmptyContent>
      <Button
        variant="link"
        asChild
        className="text-muted-foreground"
        size="sm"
      >
        <a href="#">
          {t("examples.collapsible.learnMore")} <ArrowUpRightIcon />
        </a>
      </Button>
    </Empty>
  )
}
