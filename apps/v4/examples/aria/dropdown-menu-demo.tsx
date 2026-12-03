"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Button } from "@/styles/aria-nova/ui/button"
import {
  DropdownMenu,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/styles/aria-nova/ui/dropdown-menu"

export function DropdownMenuDemo() {
  const { t } = useTranslations()

  return (
    <DropdownMenuTrigger>
      <Button variant="outline">{t("examples.open")}</Button>
      <DropdownMenu className="w-40" placement="bottom start">
        <DropdownMenuGroup>
          <DropdownMenuLabel>{t("examples.myAccount")}</DropdownMenuLabel>
          <DropdownMenuItem>
            {t("examples.profile")}<DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuItem>
            {t("examples.billing")}<DropdownMenuShortcut>⌘B</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuItem>
            {t("examples.settings")}<DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem>{t("examples.team")}</DropdownMenuItem>
          <DropdownMenuSub>
            <DropdownMenuSubTrigger>{t("examples.p416bba0c")}</DropdownMenuSubTrigger>

            <DropdownMenuSubContent>
              <DropdownMenuItem>{t("examples.email")}</DropdownMenuItem>
              <DropdownMenuItem>{t("examples.message")}</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>{t("examples.p3c25ce15")}</DropdownMenuItem>
            </DropdownMenuSubContent>
          </DropdownMenuSub>
          <DropdownMenuItem>
            New Team
            <DropdownMenuShortcut>⌘+T</DropdownMenuShortcut>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem>{t("footer.github")}</DropdownMenuItem>
          <DropdownMenuItem>{t("examples.pf32d5a3b")}</DropdownMenuItem>
          <DropdownMenuItem isDisabled>{t("examples.pd93d10ff")}</DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem>
            {t("examples.logOut")}<DropdownMenuShortcut>⇧⌘Q</DropdownMenuShortcut>
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenu>
    </DropdownMenuTrigger>
  )
}
