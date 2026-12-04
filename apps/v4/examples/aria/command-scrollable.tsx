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

import { Button } from "@/styles/aria-nova/ui/button"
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
} from "@/styles/aria-nova/ui/command"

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
          <CommandList
            renderEmptyState={() => (
              <CommandEmpty>{t("command.noResults")}</CommandEmpty>
            )}
          >
            <CommandGroup heading={t("ui.sidebar.navigation")}>
              <CommandItem textValue="Home">
                <HomeIcon />
                <span>{t("nav.home")}</span>
                <CommandShortcut>⌘H</CommandShortcut>
              </CommandItem>
              <CommandItem textValue="Inbox">
                <InboxIcon />
                <span>{t("examples.command.inbox")}</span>
                <CommandShortcut>⌘I</CommandShortcut>
              </CommandItem>
              <CommandItem textValue="Documents">
                <FileTextIcon />
                <span>{t("examples.shared.documents")}</span>
                <CommandShortcut>⌘D</CommandShortcut>
              </CommandItem>
              <CommandItem textValue="Folders">
                <FolderIcon />
                <span>{t("examples.command.folders")}</span>
                <CommandShortcut>⌘F</CommandShortcut>
              </CommandItem>
            </CommandGroup>
            <CommandSeparator />
            <CommandGroup heading={t("examples.actions")}>
              <CommandItem textValue="New File">
                <PlusIcon />
                <span>{t("examples.command.newFile")}</span>
                <CommandShortcut>⌘N</CommandShortcut>
              </CommandItem>
              <CommandItem textValue="New Folder">
                <FolderPlusIcon />
                <span>{t("examples.command.newFolder")}</span>
                <CommandShortcut>⇧⌘N</CommandShortcut>
              </CommandItem>
              <CommandItem textValue="Copy">
                <CopyIcon />
                <span>{t("common.copy")}</span>
                <CommandShortcut>⌘C</CommandShortcut>
              </CommandItem>
              <CommandItem textValue="Cut">
                <ScissorsIcon />
                <span>{t("examples.shared.cut")}</span>
                <CommandShortcut>⌘X</CommandShortcut>
              </CommandItem>
              <CommandItem textValue="Paste">
                <ClipboardPasteIcon />
                <span>{t("examples.shared.paste")}</span>
                <CommandShortcut>⌘V</CommandShortcut>
              </CommandItem>
              <CommandItem textValue="Delete">
                <TrashIcon />
                <span>{t("examples.delete")}</span>
                <CommandShortcut>⌫</CommandShortcut>
              </CommandItem>
            </CommandGroup>
            <CommandSeparator />
            <CommandGroup heading={t("examples.view")}>
              <CommandItem textValue="Grid View">
                <LayoutGridIcon />
                <span>{t("examples.command.gridView")}</span>
              </CommandItem>
              <CommandItem textValue="List View">
                <ListIcon />
                <span>{t("examples.command.listView")}</span>
              </CommandItem>
              <CommandItem textValue="Zoom In">
                <ZoomInIcon />
                <span>{t("examples.command.zoomIn")}</span>
                <CommandShortcut>⌘+</CommandShortcut>
              </CommandItem>
              <CommandItem textValue="Zoom Out">
                <ZoomOutIcon />
                <span>{t("examples.command.zoomOut")}</span>
                <CommandShortcut>⌘-</CommandShortcut>
              </CommandItem>
            </CommandGroup>
            <CommandSeparator />
            <CommandGroup heading={t("examples.account")}>
              <CommandItem textValue="Profile">
                <UserIcon />
                <span>{t("examples.profile")}</span>
                <CommandShortcut>⌘P</CommandShortcut>
              </CommandItem>
              <CommandItem textValue="Billing">
                <CreditCardIcon />
                <span>{t("examples.billing")}</span>
                <CommandShortcut>⌘B</CommandShortcut>
              </CommandItem>
              <CommandItem textValue="Settings">
                <SettingsIcon />
                <span>{t("examples.settings")}</span>
                <CommandShortcut>⌘S</CommandShortcut>
              </CommandItem>
              <CommandItem textValue="Notifications">
                <BellIcon />
                <span>{t("examples.notifications")}</span>
              </CommandItem>
              <CommandItem textValue="Help & Support">
                <HelpCircleIcon />
                <span>{t("examples.command.helpAndSupport")}</span>
              </CommandItem>
            </CommandGroup>
            <CommandSeparator />
            <CommandGroup heading={t("examples.menubar.tools")}>
              <CommandItem textValue="Calculator">
                <CalculatorIcon />
                <span>{t("examples.calculator")}</span>
              </CommandItem>
              <CommandItem textValue="Calendar">
                <CalendarIcon />
                <span>{t("examples.calendar")}</span>
              </CommandItem>
              <CommandItem textValue="Image Editor">
                <ImageIcon />
                <span>{t("examples.command.imageEditor")}</span>
              </CommandItem>
              <CommandItem textValue="Code Editor">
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
