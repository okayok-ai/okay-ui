"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import * as React from "react"
import type { Selection } from "react-aria-components"

import { Button } from "@/styles/aria-nova/ui/button"
import {
  DropdownMenu,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/styles/aria-nova/ui/dropdown-menu"

export function DropdownMenuCheckboxes() {
  const { t } = useTranslations()

  const [selectedKeys, setSelectedKeys] = React.useState<Selection>(
    new Set(["status-bar"])
  )

  return (
    <DropdownMenuTrigger>
      <Button variant="outline">{t("create.open")}</Button>
      <DropdownMenu className="w-40">
        <DropdownMenuGroup
          selectionMode="multiple"
          selectedKeys={selectedKeys}
          onSelectionChange={setSelectedKeys}
        >
          <DropdownMenuLabel>{t("create.appearance")}</DropdownMenuLabel>
          <DropdownMenuItem id="status-bar">{t("examples.dropdownMenu.statusBar")}</DropdownMenuItem>
          <DropdownMenuItem id="activity-bar" isDisabled>
            {t("visitor.activityBar")}
          </DropdownMenuItem>
          <DropdownMenuItem id="panel">{t("examples.dropdownMenu.panel")}</DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenu>
    </DropdownMenuTrigger>
  )
}
