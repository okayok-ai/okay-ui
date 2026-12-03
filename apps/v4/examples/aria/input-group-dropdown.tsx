"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { ChevronDownIcon, MoreHorizontal } from "lucide-react"

import {
  DropdownMenu,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/styles/aria-nova/ui/dropdown-menu"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/styles/aria-nova/ui/input-group"

export function InputGroupDropdown() {
  const { t } = useTranslations()

  return (
    <div className="grid w-full max-w-sm gap-4">
      <InputGroup>
        <InputGroupInput placeholder={t("examples.inputGroup.enterFileName")} />
        <InputGroupAddon align="inline-end">
          <DropdownMenuTrigger>
            <InputGroupButton variant="ghost" aria-label={t("examples.more")} size="icon-xs">
              <MoreHorizontal />
            </InputGroupButton>
            <DropdownMenu placement="bottom end" offset={8} crossOffset={-4}>
              <DropdownMenuGroup>
                <DropdownMenuItem>{t("examples.settings")}</DropdownMenuItem>
                <DropdownMenuItem>{t("examples.inputGroup.copyPath")}</DropdownMenuItem>
                <DropdownMenuItem>{t("examples.inputGroup.openLocation")}</DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenu>
          </DropdownMenuTrigger>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupInput placeholder={t("examples.inputGroup.enterSearchQuery")} />
        <InputGroupAddon align="inline-end">
          <DropdownMenuTrigger>
            <InputGroupButton variant="ghost" className="pr-1.5! text-xs">
              {t("visitor.searchIn")} <ChevronDownIcon className="size-3" />
            </InputGroupButton>
            <DropdownMenu placement="bottom end" offset={8} crossOffset={-4}>
              <DropdownMenuGroup>
                <DropdownMenuItem>{t("common.documentation")}</DropdownMenuItem>
                <DropdownMenuItem>{t("examples.inputGroup.blogPosts")}</DropdownMenuItem>
                <DropdownMenuItem>{t("nav.changelog")}</DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenu>
          </DropdownMenuTrigger>
        </InputGroupAddon>
      </InputGroup>
    </div>
  )
}
