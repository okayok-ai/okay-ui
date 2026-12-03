"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import {
  CreditCardIcon,
  LogOutIcon,
  SettingsIcon,
  UserIcon,
} from "lucide-react"

import { Button } from "@/styles/aria-nova/ui/button"
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/styles/aria-nova/ui/dropdown-menu"

export function DropdownMenuIcons() {
  const { t } = useTranslations()

  return (
    <DropdownMenuTrigger>
      <Button variant="outline">{t("examples.open")}</Button>
      <DropdownMenu>
        <DropdownMenuItem>
          <UserIcon />
          {t("examples.profile")}</DropdownMenuItem>
        <DropdownMenuItem>
          <CreditCardIcon />
          {t("examples.billing")}</DropdownMenuItem>
        <DropdownMenuItem>
          <SettingsIcon />
          {t("examples.settings")}</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive">
          <LogOutIcon />
          {t("examples.logOut")}</DropdownMenuItem>
      </DropdownMenu>
    </DropdownMenuTrigger>
  )
}
