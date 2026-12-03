"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuTrigger,
} from "@/styles/radix-nova/ui/context-menu"

export function ContextMenuBasic() {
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
          <ContextMenuItem>{t("examples.back")}</ContextMenuItem>
          <ContextMenuItem disabled>{t("examples.forward")}</ContextMenuItem>
          <ContextMenuItem>{t("examples.reload")}</ContextMenuItem>
        </ContextMenuGroup>
      </ContextMenuContent>
    </ContextMenu>
  )
}
