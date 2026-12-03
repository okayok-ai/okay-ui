"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { ArchiveIcon, PencilIcon, ShareIcon, TrashIcon } from "lucide-react"
import { Pressable } from "react-aria-components"

import {
  ContextMenu,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from "@/styles/aria-nova/ui/context-menu"

export function ContextMenuDestructive() {
  const { t } = useTranslations()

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
        <ContextMenuGroup>
          <ContextMenuItem>
            <PencilIcon />
            {t("examples.edit")}</ContextMenuItem>
          <ContextMenuItem>
            <ShareIcon />
            {t("create.share")}</ContextMenuItem>
        </ContextMenuGroup>
        <ContextMenuSeparator />
        <ContextMenuGroup>
          <ContextMenuItem variant="destructive">
            <TrashIcon />
            {t("examples.delete")}</ContextMenuItem>
        </ContextMenuGroup>
      </ContextMenu>
    </ContextMenuTrigger>
  )
}
