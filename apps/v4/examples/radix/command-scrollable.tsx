"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import * as React from "react"
import {
  BellIcon,
  CalculatorIcon,
  CalendarIcon,
  ClipboardPasteIcon,
  CodeIcon,
  CopyIcon,
  CreditCardIcon,
  FileTextIcon,
  FolderIcon,
  FolderPlusIcon,
  HelpCircleIcon,
  HomeIcon,
  ImageIcon,
  InboxIcon,
  LayoutGridIcon,
  ListIcon,
  PlusIcon,
  ScissorsIcon,
  SettingsIcon,
  TrashIcon,
  UserIcon,
  ZoomInIcon,
  ZoomOutIcon,
} from "lucide-react"

import { Button } from "@/styles/radix-nova/ui/button"
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/styles/radix-nova/ui/command"

export function CommandManyItems() {
  const { t } = useTranslations()

  const [open, setOpen] = React.useState(false)

  return (
    <div className="flex flex-col gap-4">
      <Button onClick={() => setOpen(true)} variant="outline" className="w-fit">
        {t("examples.openMenuCapital")}</Button>
      <CommandDialog open={open} onOpenChange={setOpen}>
        <Command>
          <CommandInput placeholder={t("examples.command.typeCommandSearch")} />
          <CommandList>
            <CommandEmpty>{t("command.noResults")}</CommandEmpty>
            <CommandGroup heading={t("ui.sidebar.navigation")}>
              <CommandItem>
                <HomeIcon />
                <span>{t("nav.home")}</span>
                <CommandShortcut>⌘H</CommandShortcut>
              </CommandItem>
              <CommandItem>
                <InboxIcon />
                <span>{t("examples.command.inbox")}</span>
                <CommandShortcut>⌘I</CommandShortcut>
              </CommandItem>
              <CommandItem>
                <FileTextIcon />
                <span>{t("examples.shared.documents")}</span>
                <CommandShortcut>⌘D</CommandShortcut>
              </CommandItem>
              <CommandItem>
                <FolderIcon />
                <span>{t("examples.command.folders")}</span>
                <CommandShortcut>⌘F</CommandShortcut>
              </CommandItem>
            </CommandGroup>
            <CommandSeparator />
            <CommandGroup heading={t("examples.actions")}>
              <CommandItem>
                <PlusIcon />
                <span>{t("examples.command.newFile")}</span>
                <CommandShortcut>⌘N</CommandShortcut>
              </CommandItem>
              <CommandItem>
                <FolderPlusIcon />
                <span>{t("examples.command.newFolder")}</span>
                <CommandShortcut>⇧⌘N</CommandShortcut>
              </CommandItem>
              <CommandItem>
                <CopyIcon />
                <span>{t("common.copy")}</span>
                <CommandShortcut>⌘C</CommandShortcut>
              </CommandItem>
              <CommandItem>
                <ScissorsIcon />
                <span>{t("examples.shared.cut")}</span>
                <CommandShortcut>⌘X</CommandShortcut>
              </CommandItem>
              <CommandItem>
                <ClipboardPasteIcon />
                <span>{t("examples.shared.paste")}</span>
                <CommandShortcut>⌘V</CommandShortcut>
              </CommandItem>
              <CommandItem>
                <TrashIcon />
                <span>{t("examples.delete")}</span>
                <CommandShortcut>⌫</CommandShortcut>
              </CommandItem>
            </CommandGroup>
            <CommandSeparator />
            <CommandGroup heading={t("examples.view")}>
              <CommandItem>
                <LayoutGridIcon />
                <span>{t("examples.command.gridView")}</span>
              </CommandItem>
              <CommandItem>
                <ListIcon />
                <span>{t("examples.command.listView")}</span>
              </CommandItem>
              <CommandItem>
                <ZoomInIcon />
                <span>{t("examples.command.zoomIn")}</span>
                <CommandShortcut>⌘+</CommandShortcut>
              </CommandItem>
              <CommandItem>
                <ZoomOutIcon />
                <span>{t("examples.command.zoomOut")}</span>
                <CommandShortcut>⌘-</CommandShortcut>
              </CommandItem>
            </CommandGroup>
            <CommandSeparator />
            <CommandGroup heading={t("examples.account")}>
              <CommandItem>
                <UserIcon />
                <span>{t("examples.profile")}</span>
                <CommandShortcut>⌘P</CommandShortcut>
              </CommandItem>
              <CommandItem>
                <CreditCardIcon />
                <span>{t("examples.billing")}</span>
                <CommandShortcut>⌘B</CommandShortcut>
              </CommandItem>
              <CommandItem>
                <SettingsIcon />
                <span>{t("examples.settings")}</span>
                <CommandShortcut>⌘S</CommandShortcut>
              </CommandItem>
              <CommandItem>
                <BellIcon />
                <span>{t("examples.notifications")}</span>
              </CommandItem>
              <CommandItem>
                <HelpCircleIcon />
                <span>{t("examples.command.helpAndSupport")}</span>
              </CommandItem>
            </CommandGroup>
            <CommandSeparator />
            <CommandGroup heading={t("examples.menubar.tools")}>
              <CommandItem>
                <CalculatorIcon />
                <span>{t("examples.calculator")}</span>
              </CommandItem>
              <CommandItem>
                <CalendarIcon />
                <span>{t("examples.calendar")}</span>
              </CommandItem>
              <CommandItem>
                <ImageIcon />
                <span>{t("examples.command.imageEditor")}</span>
              </CommandItem>
              <CommandItem>
                <CodeIcon />
                <span>{t("examples.shared.codeEditor")}</span>
              </CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </CommandDialog>
    </div>
  )
}
