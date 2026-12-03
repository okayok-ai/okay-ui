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
          <MenubarCheckboxItem>{t("examples.menubar.alwaysShowBookmarksBar")}</MenubarCheckboxItem>
          <MenubarCheckboxItem checked>
            {t("visitor.alwaysShowFullUrls")}
          </MenubarCheckboxItem>
          <MenubarSeparator />
          <MenubarItem inset>
            {t("examples.reload")}<MenubarShortcut>⌘R</MenubarShortcut>
          </MenubarItem>
          <MenubarItem disabled inset>
            {t("visitor.forceReload")} <MenubarShortcut>⇧⌘R</MenubarShortcut>
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>{t("examples.menubar.format")}</MenubarTrigger>
        <MenubarContent>
          <MenubarCheckboxItem checked>{t("examples.menubar.strikethrough")}</MenubarCheckboxItem>
          <MenubarCheckboxItem>{t("common.code")}</MenubarCheckboxItem>
          <MenubarCheckboxItem>{t("examples.menubar.superscript")}</MenubarCheckboxItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  )
}
