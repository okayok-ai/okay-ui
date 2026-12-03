"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/registry/new-york-v4/ui/avatar"
import { Button } from "@/registry/new-york-v4/ui/button"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/registry/new-york-v4/ui/empty"

export default function EmptyAvatar() {
  const { t } = useTranslations()

  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant="default">
          <Avatar className="size-12">
            <AvatarImage
              src="https://github.com/shadcn.png"
              className="grayscale"
            />
            <AvatarFallback>LR</AvatarFallback>
          </Avatar>
        </EmptyMedia>
        <EmptyTitle>{t("examples.empty.userOffline")}</EmptyTitle>
        <EmptyDescription>
          {t("visitor.thisUserIsCurrentlyOfflineYou")}
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button size="sm">{t("examples.empty.leaveMessage")}</Button>
      </EmptyContent>
    </Empty>
  )
}
