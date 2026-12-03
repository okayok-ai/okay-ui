"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { PencilIcon, ShareIcon, TrashIcon } from "lucide-react"

import { Button } from "@/styles/aria-nova/ui/button"
import {
  DropdownMenu,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/styles/aria-nova/ui/dropdown-menu"

export function DropdownMenuDestructive() {
  const { t } = useTranslations()

  return (
    <DropdownMenuTrigger>
      <Button variant="outline">{t("examples.actions")}</Button>
      <DropdownMenu>
        <DropdownMenuGroup>
          <DropdownMenuItem>
            <PencilIcon />
            {t("examples.edit")}</DropdownMenuItem>
          <DropdownMenuItem>
            <ShareIcon />
            {t("examples.share")}</DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem variant="destructive">
            <TrashIcon />
            {t("examples.delete")}</DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenu>
    </DropdownMenuTrigger>
  )
}
