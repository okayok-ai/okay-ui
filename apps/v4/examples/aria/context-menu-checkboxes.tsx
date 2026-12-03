"use client"

import { useTranslations } from "@/lib/i18n/use-translations"

import { useState } from "react"
import { Pressable, type Selection } from "react-aria-components"

import {
  ContextMenu,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuTrigger,
} from "@/styles/aria-nova/ui/context-menu"

export function ContextMenuCheckboxes() {
  const { t } = useTranslations()
  const [selectedKeys, setSelectedKeys] = useState<Selection>(
    new Set(["bookmarks-bar", "developer-tools"])
  )

  return (
    <ContextMenuTrigger>
      <Pressable>
        <div
          role="button"
          className="flex aspect-video w-full max-w-xs items-center justify-center rounded-xl border border-dashed text-sm"
        >
          <span className="hidden pointer-fine:inline-block">
            {t("visitor.rightClickHere")}
          </span>
          <span className="hidden pointer-coarse:inline-block">
            {t("visitor.longPressHere")}
          </span>
        </div>
      </Pressable>
      <ContextMenu>
        <ContextMenuGroup
          selectionMode="multiple"
          selectedKeys={selectedKeys}
          onSelectionChange={setSelectedKeys}
        >
          <ContextMenuItem id="bookmarks-bar">
            {t("visitor.showBookmarksBar")}
          </ContextMenuItem>
          <ContextMenuItem>{t("examples.contextMenu.showFullUrLs")}</ContextMenuItem>
          <ContextMenuItem id="developer-tools">
            {t("visitor.showDeveloperTools")}
          </ContextMenuItem>
        </ContextMenuGroup>
      </ContextMenu>
    </ContextMenuTrigger>
  )
}
