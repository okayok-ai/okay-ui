"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import {
  IconBookmark,
  IconHeart,
  IconInbox,
  IconStar,
} from "@tabler/icons-react"

import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/registry/new-york-v4/ui/empty"

export default function EmptyIcon() {
  const { t } = useTranslations()

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <Empty>
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <IconInbox />
          </EmptyMedia>
          <EmptyTitle>{t("visitor.noMessages")}</EmptyTitle>
          <EmptyDescription>
            {t("visitor.yourInboxIsEmptyNewMessages")}
          </EmptyDescription>
        </EmptyHeader>
      </Empty>

      <Empty>
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <IconStar />
          </EmptyMedia>
          <EmptyTitle>{t("visitor.noFavorites")}</EmptyTitle>
          <EmptyDescription>
            {t("visitor.itemsYouMarkAsFavoritesWill")}
          </EmptyDescription>
        </EmptyHeader>
      </Empty>

      <Empty>
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <IconHeart />
          </EmptyMedia>
          <EmptyTitle>{t("visitor.noLikesYet")}</EmptyTitle>
          <EmptyDescription>
            {t("visitor.contentYouLikeWillBeSaved")}
          </EmptyDescription>
        </EmptyHeader>
      </Empty>

      <Empty>
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <IconBookmark />
          </EmptyMedia>
          <EmptyTitle>{t("visitor.noBookmarks")}</EmptyTitle>
          <EmptyDescription>
            {t("visitor.saveInterestingContentByBookmarkingIt")}
          </EmptyDescription>
        </EmptyHeader>
      </Empty>
    </div>
  )
}
