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
            <MenubarSubTrigger>{t("examples.share")}</MenubarSubTrigger>
            <MenubarSubContent>
              <MenubarItem>{t("examples.p09406ac2")}</MenubarItem>
              <MenubarItem>{t("examples.pf1702b46")}</MenubarItem>
              <MenubarItem>{t("examples.p70440046")}</MenubarItem>
            </MenubarSubContent>
          </MenubarSub>
          <MenubarSeparator />
          <MenubarItem>
            Print... <MenubarShortcut>⌘P</MenubarShortcut>
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>{t("examples.edit")}</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>
            Undo <MenubarShortcut>⌘Z</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>
            Redo <MenubarShortcut>⇧⌘Z</MenubarShortcut>
          </MenubarItem>
          <MenubarSeparator />
          <MenubarSub>
            <MenubarSubTrigger>{t("examples.pdf251b06")}</MenubarSubTrigger>
            <MenubarSubContent>
              <MenubarItem>{t("examples.p15943f58")}</MenubarItem>
              <MenubarItem>{t("examples.pdeadc9fe")}</MenubarItem>
              <MenubarItem>{t("examples.pc334d66b")}</MenubarItem>
            </MenubarSubContent>
          </MenubarSub>
          <MenubarSeparator />
          <MenubarItem>{t("examples.p38d13bda")}</MenubarItem>
          <MenubarItem>{t("examples.copy")}</MenubarItem>
          <MenubarItem>{t("examples.pdb248300")}</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  )
}
