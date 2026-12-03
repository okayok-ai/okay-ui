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

import { Button } from "@/registry/new-york-v4/ui/button"
import { ButtonGroup } from "@/registry/new-york-v4/ui/button-group"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/registry/new-york-v4/ui/dropdown-menu"

export default function ButtonGroupDropdown() {
  const { t } = useTranslations()

  return (
    <ButtonGroup>
      <Button variant="outline">{t("examples.buttonGroup.follow")}</Button>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" className="pl-2!">
            <ChevronDownIcon />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="[--radius:1rem]">
          <DropdownMenuGroup>
            <DropdownMenuItem>
              <VolumeOffIcon />
              {t("ui.uiElements.muteConversation")}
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
              {t("ui.uiElements.deleteConversation")}
            </DropdownMenuItem>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    </ButtonGroup>
  )
}
