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
          <CommandInput placeholder={t("examples.paf381432")} />
          <CommandList
            renderEmptyState={() => (
              <CommandEmpty>{t("examples.noResults")}</CommandEmpty>
            )}
          >
            <CommandGroup heading="Navigation">
              <CommandItem textValue="Home">
                <HomeIcon />
                <span>{t("examples.home")}</span>
                <CommandShortcut>⌘H</CommandShortcut>
              </CommandItem>
              <CommandItem textValue="Inbox">
                <InboxIcon />
                <span>{t("examples.p44caf746")}</span>
                <CommandShortcut>⌘I</CommandShortcut>
              </CommandItem>
              <CommandItem textValue="Documents">
                <FileTextIcon />
                <span>{t("examples.p687c8286")}</span>
                <CommandShortcut>⌘D</CommandShortcut>
              </CommandItem>
              <CommandItem textValue="Folders">
                <FolderIcon />
                <span>{t("examples.p19adc47b")}</span>
                <CommandShortcut>⌘F</CommandShortcut>
              </CommandItem>
            </CommandGroup>
            <CommandSeparator />
            <CommandGroup heading="Actions">
              <CommandItem textValue="New File">
                <PlusIcon />
                <span>{t("examples.pccaf85ee")}</span>
                <CommandShortcut>⌘N</CommandShortcut>
              </CommandItem>
              <CommandItem textValue="New Folder">
                <FolderPlusIcon />
                <span>{t("examples.pd8eddd70")}</span>
                <CommandShortcut>⇧⌘N</CommandShortcut>
              </CommandItem>
              <CommandItem textValue="Copy">
                <CopyIcon />
                <span>{t("examples.copy")}</span>
                <CommandShortcut>⌘C</CommandShortcut>
              </CommandItem>
              <CommandItem textValue="Cut">
                <ScissorsIcon />
                <span>{t("examples.p38d13bda")}</span>
                <CommandShortcut>⌘X</CommandShortcut>
              </CommandItem>
              <CommandItem textValue="Paste">
                <ClipboardPasteIcon />
                <span>{t("examples.pdb248300")}</span>
                <CommandShortcut>⌘V</CommandShortcut>
              </CommandItem>
              <CommandItem textValue="Delete">
                <TrashIcon />
                <span>{t("examples.delete")}</span>
                <CommandShortcut>⌫</CommandShortcut>
              </CommandItem>
            </CommandGroup>
            <CommandSeparator />
            <CommandGroup heading="View">
              <CommandItem textValue="Grid View">
                <LayoutGridIcon />
                <span>{t("examples.p602bf129")}</span>
              </CommandItem>
              <CommandItem textValue="List View">
                <ListIcon />
                <span>{t("examples.pfb1bde1b")}</span>
              </CommandItem>
              <CommandItem textValue="Zoom In">
                <ZoomInIcon />
                <span>{t("examples.pe59ac86a")}</span>
                <CommandShortcut>⌘+</CommandShortcut>
              </CommandItem>
              <CommandItem textValue="Zoom Out">
                <ZoomOutIcon />
                <span>{t("examples.p87af1da3")}</span>
                <CommandShortcut>⌘-</CommandShortcut>
              </CommandItem>
            </CommandGroup>
            <CommandSeparator />
            <CommandGroup heading="Account">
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
                <span>{t("examples.p2746ea55")}</span>
              </CommandItem>
            </CommandGroup>
            <CommandSeparator />
            <CommandGroup heading="Tools">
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
                <span>{t("examples.p3cd4999d")}</span>
              </CommandItem>
              <CommandItem textValue="Code Editor">
                <CodeIcon />
                <span>{t("examples.p926f4277")}</span>
              </CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </CommandDialog>
    </div>
  )
}
