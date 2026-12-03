"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSeparator,
  MenubarShortcut,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarTrigger,
} from "@/registry/new-york-v4/ui/menubar"

export default function MenubarDemo() {
  const { t } = useTranslations()

  return (
    <Menubar>
      <MenubarMenu>
        <MenubarTrigger>{t("examples.file")}</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>
            {t("visitor.newTab")} <MenubarShortcut>⌘T</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>
            {t("visitor.newWindow")} <MenubarShortcut>⌘N</MenubarShortcut>
          </MenubarItem>
          <MenubarItem disabled>{t("examples.menubar.newIncognitoWindow")}</MenubarItem>
          <MenubarSeparator />
          <MenubarSub>
            <MenubarSubTrigger>{t("create.share")}</MenubarSubTrigger>
            <MenubarSubContent>
              <MenubarItem>{t("examples.menubar.emailLink")}</MenubarItem>
              <MenubarItem>{t("examples.menubar.messages")}</MenubarItem>
              <MenubarItem>{t("homeCards.notes")}</MenubarItem>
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
              <MenubarItem>{t("examples.menubar.searchTheWeb")}</MenubarItem>
              <MenubarSeparator />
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
      <MenubarMenu>
        <MenubarTrigger>{t("examples.view")}</MenubarTrigger>
        <MenubarContent>
          <MenubarCheckboxItem>{t("examples.menubar.alwaysShowBookmarksBar")}</MenubarCheckboxItem>
          <MenubarCheckboxItem checked>
            {t("visitor.alwaysShowFullUrls")}
          </MenubarCheckboxItem>
          <MenubarSeparator />
          <MenubarItem inset>
            {t("examples.reload")} <MenubarShortcut>⌘R</MenubarShortcut>
          </MenubarItem>
          <MenubarItem disabled inset>
            {t("visitor.forceReload")} <MenubarShortcut>⇧⌘R</MenubarShortcut>
          </MenubarItem>
          <MenubarSeparator />
          <MenubarItem inset>{t("examples.menubar.toggleFullscreen")}</MenubarItem>
          <MenubarSeparator />
          <MenubarItem inset>{t("examples.menubar.hideSidebar")}</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>{t("examples.menubar.profiles")}</MenubarTrigger>
        <MenubarContent>
          <MenubarRadioGroup value="benoit">
            <MenubarRadioItem value="andy">Andy</MenubarRadioItem>
            <MenubarRadioItem value="benoit">Benoit</MenubarRadioItem>
            <MenubarRadioItem value="Luis">Luis</MenubarRadioItem>
          </MenubarRadioGroup>
          <MenubarSeparator />
          <MenubarItem inset>{t("examples.menubar.edit")}</MenubarItem>
          <MenubarSeparator />
          <MenubarItem inset>{t("examples.menubar.addProfile")}</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  )
}
