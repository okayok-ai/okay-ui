"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Button } from "@/styles/base-nova/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/styles/base-nova/ui/dropdown-menu"

export function DropdownMenuBasic() {
  const { t } = useTranslations()

  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline" />}>
        {t("create.open")}</DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuGroup>
          <DropdownMenuLabel>{t("examples.myAccount")}</DropdownMenuLabel>
          <DropdownMenuItem>{t("examples.profile")}</DropdownMenuItem>
          <DropdownMenuItem>{t("examples.billing")}</DropdownMenuItem>
          <DropdownMenuItem>{t("examples.settings")}</DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem>{t("footer.github")}</DropdownMenuItem>
        <DropdownMenuItem>{t("homeCards.support")}</DropdownMenuItem>
        <DropdownMenuItem disabled>{t("examples.dropdownMenu.api")}</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
