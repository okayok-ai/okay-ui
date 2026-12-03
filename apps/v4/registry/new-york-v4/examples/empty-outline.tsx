"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { IconCloud } from "@tabler/icons-react"

import { Button } from "@/registry/new-york-v4/ui/button"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/registry/new-york-v4/ui/empty"

export default function EmptyOutline() {
  const { t } = useTranslations()

  return (
    <Empty className="border border-dashed">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <IconCloud />
        </EmptyMedia>
        <EmptyTitle>{t("examples.empty.cloudStorageEmpty")}</EmptyTitle>
        <EmptyDescription>
          {t("visitor.uploadFilesToYourCloudStorage")}
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button variant="outline" size="sm">
          {t("visitor.uploadFiles")}
        </Button>
      </EmptyContent>
    </Empty>
  )
}
