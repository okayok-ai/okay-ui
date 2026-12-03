"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarShortcut,
  MenubarTrigger,
} from "@/styles/radix-nova/ui/menubar"

export function MenubarCheckbox() {
  const { t } = useTranslations()

  return (
    <Menubar className="w-72">
      <MenubarMenu>
        <MenubarTrigger>{t("examples.view")}</MenubarTrigger>
        <MenubarContent className="w-64">
          <MenubarCheckboxItem>{t("examples.pc8186fca")}</MenubarCheckboxItem>
          <MenubarCheckboxItem checked>
            Always Show Full URLs
          </MenubarCheckboxItem>
          <MenubarSeparator />
          <MenubarItem inset>
            {t("examples.reload")}<MenubarShortcut>⌘R</MenubarShortcut>
          </MenubarItem>
          <MenubarItem disabled inset>
            Force Reload <MenubarShortcut>⇧⌘R</MenubarShortcut>
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>{t("examples.p041a5dec")}</MenubarTrigger>
        <MenubarContent>
          <MenubarCheckboxItem checked>{t("examples.pa93b9a68")}</MenubarCheckboxItem>
          <MenubarCheckboxItem>{t("examples.code")}</MenubarCheckboxItem>
          <MenubarCheckboxItem>{t("examples.pcea3f59b")}</MenubarCheckboxItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  )
}
