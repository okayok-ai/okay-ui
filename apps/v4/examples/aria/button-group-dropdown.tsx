"use client"

import { useTranslations } from "@/lib/i18n/use-translations"

import {
  AlertTriangleIcon,
  CheckIcon,
  ChevronDownIcon,
  CopyIcon,
  ShareIcon,
  TrashIcon,
  UserRoundXIcon,
  VolumeOffIcon,
} from "lucide-react"

import { Button } from "@/styles/aria-nova/ui/button"
import { ButtonGroup } from "@/styles/aria-nova/ui/button-group"
import {
  DropdownMenu,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/styles/aria-nova/ui/dropdown-menu"

export default function ButtonGroupDropdown() {
  const { t } = useTranslations()
  return (
    <ButtonGroup>
      <Button variant="outline">{t("examples.buttonGroup.follow")}</Button>
      <DropdownMenuTrigger>
        <Button variant="outline" className="pl-2!">
          <ChevronDownIcon />
        </Button>
        <DropdownMenu placement="bottom end" className="w-44">
          <DropdownMenuGroup>
            <DropdownMenuItem>
              <VolumeOffIcon />
              {t("homeCards.muteConversation")}
            </DropdownMenuItem>
            <DropdownMenuItem>
              <CheckIcon />
              {t("homeCards.markAsRead")}
            </DropdownMenuItem>
            <DropdownMenuItem>
              <AlertTriangleIcon />
              {t("ui.uiElements.reportConversation")}
            </DropdownMenuItem>
            <DropdownMenuItem>
              <UserRoundXIcon />
              {t("homeCards.blockUser")}
            </DropdownMenuItem>
            <DropdownMenuItem>
              <ShareIcon />
              {t("ui.uiElements.shareConversation")}
            </DropdownMenuItem>
            <DropdownMenuItem>
              <CopyIcon />
              {t("ui.uiElements.copyConversation")}
            </DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            <DropdownMenuItem variant="destructive">
              <TrashIcon />
              {t("homeCards.deleteConversation")}
            </DropdownMenuItem>
          </DropdownMenuGroup>
        </DropdownMenu>
      </DropdownMenuTrigger>
    </ButtonGroup>
  )
}
