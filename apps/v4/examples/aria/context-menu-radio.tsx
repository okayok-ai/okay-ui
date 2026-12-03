"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import * as React from "react"
import { Pressable } from "react-aria-components"

import {
  ContextMenu,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from "@/styles/aria-nova/ui/context-menu"

export function ContextMenuRadio() {
  const { t } = useTranslations()

  const [user, setUser] = React.useState("pedro")
  const [theme, setTheme] = React.useState("light")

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
          selectionMode="single"
          selectedKeys={[user]}
          onSelectionChange={(keys) =>
            setUser(
              keys === "all" ? "pedro" : (keys.values().next().value as string)
            )
          }
        >
          <ContextMenuLabel>{t("examples.contextMenu.people")}</ContextMenuLabel>
          <ContextMenuItem id="pedro">Pedro Duarte</ContextMenuItem>
          <ContextMenuItem id="colm">Colm Tuite</ContextMenuItem>
        </ContextMenuGroup>
        <ContextMenuSeparator />
        <ContextMenuGroup
          selectionMode="single"
          selectedKeys={[theme]}
          onSelectionChange={(keys) =>
            setTheme(
              keys === "all" ? "system" : (keys.values().next().value as string)
            )
          }
        >
          <ContextMenuLabel>{t("create.theme")}</ContextMenuLabel>
          <ContextMenuItem id="light">{t("examples.light")}</ContextMenuItem>
          <ContextMenuItem id="dark">{t("examples.dark")}</ContextMenuItem>
          <ContextMenuItem id="system">{t("examples.system")}</ContextMenuItem>
        </ContextMenuGroup>
      </ContextMenu>
    </ContextMenuTrigger>
  )
}
