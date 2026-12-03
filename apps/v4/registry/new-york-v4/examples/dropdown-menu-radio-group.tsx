"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import * as React from "react"

import { Button } from "@/registry/new-york-v4/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/registry/new-york-v4/ui/dropdown-menu"

export default function DropdownMenuRadioGroupDemo() {
  const { t } = useTranslations()

  const [position, setPosition] = React.useState("bottom")

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">{t("create.open")}</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuLabel>{t("examples.dropdownMenu.panelPosition")}</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuRadioGroup value={position} onValueChange={setPosition}>
          <DropdownMenuRadioItem value="top">{t("examples.dropdownMenu.top")}</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="bottom">{t("examples.dropdownMenu.bottom")}</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="right">{t("examples.dropdownMenu.right")}</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
