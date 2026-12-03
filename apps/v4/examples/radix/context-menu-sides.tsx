"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuTrigger,
} from "@/styles/radix-nova/ui/context-menu"

export function ContextMenuSides() {
  const { t } = useTranslations()

  return (
    <div className="grid w-full max-w-sm grid-cols-2 gap-4">
      <ContextMenu>
        <ContextMenuTrigger className="flex aspect-video w-full max-w-xs items-center justify-center rounded-xl border border-dashed text-sm">
          <span className="hidden pointer-fine:inline-block">
            {t("visitor.rightClickTop")}
          </span>
          <span className="hidden pointer-coarse:inline-block">
            {t("visitor.longPressTop")}
          </span>
        </ContextMenuTrigger>
        <ContextMenuContent side="top">
          <ContextMenuGroup>
            <ContextMenuItem>{t("examples.back")}</ContextMenuItem>
            <ContextMenuItem>{t("examples.forward")}</ContextMenuItem>
            <ContextMenuItem>{t("examples.reload")}</ContextMenuItem>
          </ContextMenuGroup>
        </ContextMenuContent>
      </ContextMenu>
      <ContextMenu>
        <ContextMenuTrigger className="flex aspect-video w-full max-w-xs items-center justify-center rounded-xl border border-dashed text-sm">
          <span className="hidden pointer-fine:inline-block">
            {t("visitor.rightClickRight")}
          </span>
          <span className="hidden pointer-coarse:inline-block">
            {t("visitor.longPressRight")}
          </span>
        </ContextMenuTrigger>
        <ContextMenuContent side="right">
          <ContextMenuGroup>
            <ContextMenuItem>{t("examples.back")}</ContextMenuItem>
            <ContextMenuItem>{t("examples.forward")}</ContextMenuItem>
            <ContextMenuItem>{t("examples.reload")}</ContextMenuItem>
          </ContextMenuGroup>
        </ContextMenuContent>
      </ContextMenu>
      <ContextMenu>
        <ContextMenuTrigger className="flex aspect-video w-full max-w-xs items-center justify-center rounded-xl border border-dashed text-sm">
          <span className="hidden pointer-fine:inline-block">
            {t("visitor.rightClickBottom")}
          </span>
          <span className="hidden pointer-coarse:inline-block">
            {t("visitor.longPressBottom")}
          </span>
        </ContextMenuTrigger>
        <ContextMenuContent side="bottom">
          <ContextMenuGroup>
            <ContextMenuItem>{t("examples.back")}</ContextMenuItem>
            <ContextMenuItem>{t("examples.forward")}</ContextMenuItem>
            <ContextMenuItem>{t("examples.reload")}</ContextMenuItem>
          </ContextMenuGroup>
        </ContextMenuContent>
      </ContextMenu>
      <ContextMenu>
        <ContextMenuTrigger className="flex aspect-video w-full max-w-xs items-center justify-center rounded-xl border border-dashed text-sm">
          <span className="hidden pointer-fine:inline-block">
            {t("visitor.rightClickLeft")}
          </span>
          <span className="hidden pointer-coarse:inline-block">
            {t("visitor.longPressLeft")}
          </span>
        </ContextMenuTrigger>
        <ContextMenuContent side="left">
          <ContextMenuGroup>
            <ContextMenuItem>{t("examples.back")}</ContextMenuItem>
            <ContextMenuItem>{t("examples.forward")}</ContextMenuItem>
            <ContextMenuItem>{t("examples.reload")}</ContextMenuItem>
          </ContextMenuGroup>
        </ContextMenuContent>
      </ContextMenu>
    </div>
  )
}
