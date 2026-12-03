"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import {
  FileIcon,
  FolderIcon,
  HelpCircleIcon,
  SaveIcon,
  SettingsIcon,
  TrashIcon,
} from "lucide-react"

import {
  Menubar,
  MenubarContent,
  MenubarGroup,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarShortcut,
  MenubarTrigger,
} from "@/styles/radix-nova/ui/menubar"

export function MenubarIcons() {
  const { t } = useTranslations()

  return (
    <Menubar className="w-72">
      <MenubarMenu>
        <MenubarTrigger>{t("examples.file")}</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>
            <FileIcon />
            {t("examples.command.newFile")} <MenubarShortcut>⌘N</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>
            <FolderIcon />
            {t("visitor.openFolder")}
          </MenubarItem>
          <MenubarSeparator />
          <MenubarItem>
            <SaveIcon />
            {t("examples.save")}<MenubarShortcut>⌘S</MenubarShortcut>
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>{t("examples.more")}</MenubarTrigger>
        <MenubarContent>
          <MenubarGroup>
            <MenubarItem>
              <SettingsIcon />
              {t("examples.settings")}</MenubarItem>
            <MenubarItem>
              <HelpCircleIcon />
              {t("examples.shared.help")}
            </MenubarItem>
            <MenubarSeparator />
            <MenubarItem variant="destructive">
              <TrashIcon />
              {t("examples.delete")}</MenubarItem>
          </MenubarGroup>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  )
}
