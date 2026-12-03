"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarShortcut,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarTrigger,
} from "@/styles/radix-nova/ui/menubar"

export function MenubarSubmenu() {
  const { t } = useTranslations()

  return (
    <Menubar className="w-72">
      <MenubarMenu>
        <MenubarTrigger>{t("examples.file")}</MenubarTrigger>
        <MenubarContent>
          <MenubarSub>
            <MenubarSubTrigger>{t("create.share")}</MenubarSubTrigger>
            <MenubarSubContent>
              <MenubarItem>{t("examples.menubar.emailLink")}</MenubarItem>
              <MenubarItem>{t("examples.menubar.messages")}</MenubarItem>
              <MenubarItem>{t("typeset.item.notes")}</MenubarItem>
            </MenubarSubContent>
          </MenubarSub>
          <MenubarSeparator />
          <MenubarItem>
            {t("visitor.print")} <MenubarShortcut>⌘P</MenubarShortcut>
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>{t("examples.edit")}</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>
            {t("create.undo")} <MenubarShortcut>⌘Z</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>
            {t("create.redo")} <MenubarShortcut>⇧⌘Z</MenubarShortcut>
          </MenubarItem>
          <MenubarSeparator />
          <MenubarSub>
            <MenubarSubTrigger>{t("examples.menubar.find2")}</MenubarSubTrigger>
            <MenubarSubContent>
              <MenubarItem>{t("examples.menubar.find")}</MenubarItem>
              <MenubarItem>{t("examples.menubar.findNext")}</MenubarItem>
              <MenubarItem>{t("examples.menubar.findPrevious")}</MenubarItem>
            </MenubarSubContent>
          </MenubarSub>
          <MenubarSeparator />
          <MenubarItem>{t("examples.shared.cut")}</MenubarItem>
          <MenubarItem>{t("common.copy")}</MenubarItem>
          <MenubarItem>{t("examples.shared.paste")}</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  )
}
