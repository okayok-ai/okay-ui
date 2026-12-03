"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuTrigger,
} from "@/styles/radix-nova/ui/context-menu"

export function ContextMenuCheckboxes() {
  const { t } = useTranslations()
  return (
    <ContextMenu>
      <ContextMenuTrigger className="flex aspect-video w-full max-w-xs items-center justify-center rounded-xl border border-dashed text-sm">
        <span className="hidden pointer-fine:inline-block">
          {t("visitor.rightClickHere")}
        </span>
        <span className="hidden pointer-coarse:inline-block">
          {t("visitor.longPressHere")}
        </span>
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuGroup>
          <ContextMenuCheckboxItem defaultChecked>
            {t("visitor.showBookmarksBar")}
          </ContextMenuCheckboxItem>
          <ContextMenuCheckboxItem>{t("examples.contextMenu.showFullUrLs")}</ContextMenuCheckboxItem>
          <ContextMenuCheckboxItem defaultChecked>
            {t("visitor.showDeveloperTools")}
          </ContextMenuCheckboxItem>
        </ContextMenuGroup>
      </ContextMenuContent>
    </ContextMenu>
  )
}
