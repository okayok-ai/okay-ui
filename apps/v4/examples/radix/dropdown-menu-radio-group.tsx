"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import * as React from "react"

import { Button } from "@/styles/radix-nova/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/styles/radix-nova/ui/dropdown-menu"

export function DropdownMenuRadioGroupDemo() {
  const { t } = useTranslations()

  const [position, setPosition] = React.useState("bottom")

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">{t("create.open")}</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-32">
        <DropdownMenuGroup>
          <DropdownMenuLabel>{t("examples.dropdownMenu.panelPosition")}</DropdownMenuLabel>
          <DropdownMenuRadioGroup value={position} onValueChange={setPosition}>
            <DropdownMenuRadioItem value="top">{t("examples.dropdownMenu.top")}</DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="bottom">{t("examples.dropdownMenu.bottom")}</DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="right">{t("examples.dropdownMenu.right")}</DropdownMenuRadioItem>
          </DropdownMenuRadioGroup>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
