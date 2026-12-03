"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import * as React from "react"
import { BellIcon, MailIcon, MessageSquareIcon } from "lucide-react"
import type { Selection } from "react-aria-components"

import { Button } from "@/styles/aria-nova/ui/button"
import {
  DropdownMenu,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/styles/aria-nova/ui/dropdown-menu"

export function DropdownMenuCheckboxesIcons() {
  const { t } = useTranslations()

  const [notifications, setNotifications] = React.useState<Selection>(
    new Set(["email", "push"])
  )

  return (
    <DropdownMenuTrigger>
      <Button variant="outline">{t("examples.notifications")}</Button>
      <DropdownMenu className="w-48">
        <DropdownMenuGroup
          selectionMode="multiple"
          selectedKeys={notifications}
          onSelectionChange={setNotifications}
        >
          <DropdownMenuLabel>{t("examples.shared.notificationPreferences")}</DropdownMenuLabel>
          <DropdownMenuItem id="email">
            <MailIcon />
            {t("visitor.emailNotifications")}
          </DropdownMenuItem>
          <DropdownMenuItem id="sms">
            <MessageSquareIcon />
            {t("visitor.smsNotifications")}
          </DropdownMenuItem>
          <DropdownMenuItem id="push">
            <BellIcon />
            {t("visitor.pushNotifications")}
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenu>
    </DropdownMenuTrigger>
  )
}
