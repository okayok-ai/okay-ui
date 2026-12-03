"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import * as React from "react"

import { Button } from "@/styles/aria-nova/ui/button"
import {
  DropdownMenu,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/styles/aria-nova/ui/dropdown-menu"

export function DropdownMenuRadioGroupDemo() {
  const { t } = useTranslations()

  const [position, setPosition] = React.useState("bottom")

  return (
    <DropdownMenuTrigger>
      <Button variant="outline">{t("examples.open")}</Button>
      <DropdownMenu className="w-32">
        <DropdownMenuGroup
          selectionMode="single"
          selectedKeys={[position]}
          onSelectionChange={(keys) => setPosition([...keys][0] as string)}
        >
          <DropdownMenuLabel>{t("examples.p50fce045")}</DropdownMenuLabel>
          <DropdownMenuItem id="top">{t("examples.pcae0435c")}</DropdownMenuItem>
          <DropdownMenuItem id="bottom">{t("examples.pcce7f2f2")}</DropdownMenuItem>
          <DropdownMenuItem id="right">{t("examples.p954daa8b")}</DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenu>
    </DropdownMenuTrigger>
  )
}
