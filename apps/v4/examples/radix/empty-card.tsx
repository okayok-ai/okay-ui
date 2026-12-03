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
        <EmptyTitle>{t("examples.pcac330d7")}</EmptyTitle>
        <EmptyDescription>
          You haven&apos;t created any projects yet. Get started by creating
          your first project.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <div className="flex gap-2">
          <Button asChild>
            <a href="#">{t("examples.pa8d8ff51")}</a>
          </Button>
          <Button variant="outline">{t("examples.p447a25af")}</Button>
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
