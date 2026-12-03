"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Button } from "@/styles/aria-nova/ui/button"
import {
  DropdownMenu,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/styles/aria-nova/ui/dropdown-menu"

export function DropdownMenuBasic() {
  const { t } = useTranslations()

  return (
    <DropdownMenuTrigger>
      <Button variant="outline">{t("create.open")}</Button>
      <DropdownMenu>
        <DropdownMenuGroup>
          <DropdownMenuLabel>{t("examples.myAccount")}</DropdownMenuLabel>
          <DropdownMenuItem>{t("examples.profile")}</DropdownMenuItem>
          <DropdownMenuItem>{t("examples.billing")}</DropdownMenuItem>
          <DropdownMenuItem>{t("examples.settings")}</DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem>{t("footer.github")}</DropdownMenuItem>
        <DropdownMenuItem>{t("homeCards.support")}</DropdownMenuItem>
        <DropdownMenuItem isDisabled>{t("examples.dropdownMenu.api")}</DropdownMenuItem>
      </DropdownMenu>
    </DropdownMenuTrigger>
  )
}
