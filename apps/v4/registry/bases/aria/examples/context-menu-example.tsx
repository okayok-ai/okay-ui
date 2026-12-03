"use client"

import { useTranslations } from "@/lib/i18n/use-translations"

import * as React from "react"
import { Pressable, type Selection } from "react-aria-components"

import {
  Example,
  ExampleWrapper,
} from "@/registry/bases/aria/components/example"
import { Button } from "@/registry/bases/aria/ui/button"
import {
  ContextMenu,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from "@/registry/bases/aria/ui/context-menu"
import {
  Dialog,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/registry/bases/aria/ui/dialog"
import { IconPlaceholder } from "@/app/(create)/components/icon-placeholder"

export default function ContextMenuExample() {
  return (
    <ExampleWrapper>
      <ContextMenuBasic />
      <ContextMenuWithIcons />
      <ContextMenuWithSides />
      <ContextMenuWithShortcuts />
      <ContextMenuWithSubmenu />
      <ContextMenuWithGroups />
      <ContextMenuWithCheckboxes />
      <ContextMenuWithRadio />
      <ContextMenuWithDestructive />
      <ContextMenuInDialog />
      <ContextMenuWithInset />
    </ExampleWrapper>
  )
}

function ContextMenuBasic() {
  const { t } = useTranslations()
  return (
    <Example title={t("visitor.basic")}>
      <ContextMenuTrigger>
        <Pressable>
          <div
            role="button"
            className="flex aspect-[2/0.5] w-full items-center justify-center rounded-lg border text-sm"
          >
            {t("visitor.rightClickHere")}
          </div>
        </Pressable>
        <ContextMenu>
          <ContextMenuGroup>
            <ContextMenuItem>{t("examples.back")}</ContextMenuItem>
            <ContextMenuItem isDisabled>{t("examples.forward")}</ContextMenuItem>
            <ContextMenuItem>{t("examples.reload")}</ContextMenuItem>
          </ContextMenuGroup>
        </ContextMenu>
      </ContextMenuTrigger>
    </Example>
  )
}

function ContextMenuWithIcons() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.section.s001")}>
      <ContextMenuTrigger>
        <Pressable>
          <div
            role="button"
            className="flex aspect-[2/0.5] w-full items-center justify-center rounded-lg border text-sm"
          >
            {t("visitor.rightClickHere")}
          </div>
        </Pressable>
        <ContextMenu>
          <ContextMenuGroup>
            <ContextMenuItem>
              <IconPlaceholder
                lucide="CopyIcon"
                tabler="IconCopy"
                hugeicons="CopyIcon"
                phosphor="CopyIcon"
                remixicon="RiFileCopyLine"
              />
              {t("common.copy")}
            </ContextMenuItem>
            <ContextMenuItem>
              <IconPlaceholder
                lucide="ScissorsIcon"
                tabler="IconCut"
                hugeicons="ScissorIcon"
                phosphor="ScissorsIcon"
                remixicon="RiScissorsLine"
              />
              {t("examples.shared.cut")}
            </ContextMenuItem>
            <ContextMenuItem>
              <IconPlaceholder
                lucide="ClipboardPasteIcon"
                tabler="IconClipboard"
                hugeicons="ClipboardIcon"
                phosphor="ClipboardIcon"
                remixicon="RiClipboardLine"
              />
              {t("examples.shared.paste")}
            </ContextMenuItem>
          </ContextMenuGroup>
          <ContextMenuSeparator />
          <ContextMenuGroup>
            <ContextMenuItem variant="destructive">
              <IconPlaceholder
                lucide="TrashIcon"
                tabler="IconTrash"
                hugeicons="DeleteIcon"
                phosphor="TrashIcon"
                remixicon="RiDeleteBinLine"
              />
              {t("examples.delete")}
            </ContextMenuItem>
          </ContextMenuGroup>
        </ContextMenu>
      </ContextMenuTrigger>
    </Example>
  )
}

function ContextMenuWithShortcuts() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.section.s011")}>
      <ContextMenuTrigger>
        <Pressable>
          <div
            role="button"
            className="flex aspect-[2/0.5] w-full items-center justify-center rounded-lg border text-sm"
          >
            {t("visitor.rightClickHere")}
          </div>
        </Pressable>
        <ContextMenu>
          <ContextMenuGroup>
            <ContextMenuItem>
              {t("examples.back")}
              <ContextMenuShortcut>⌘[</ContextMenuShortcut>
            </ContextMenuItem>
            <ContextMenuItem isDisabled>
              {t("examples.forward")}
              <ContextMenuShortcut>⌘]</ContextMenuShortcut>
            </ContextMenuItem>
            <ContextMenuItem>
              {t("examples.reload")}
              <ContextMenuShortcut>⌘R</ContextMenuShortcut>
            </ContextMenuItem>
          </ContextMenuGroup>
          <ContextMenuSeparator />
          <ContextMenuGroup>
            <ContextMenuItem>
              {t("examples.save")}
              <ContextMenuShortcut>⌘S</ContextMenuShortcut>
            </ContextMenuItem>
            <ContextMenuItem>
              {t("visitor.saveAs")}
              <ContextMenuShortcut>⇧⌘S</ContextMenuShortcut>
            </ContextMenuItem>
          </ContextMenuGroup>
        </ContextMenu>
      </ContextMenuTrigger>
    </Example>
  )
}

function ContextMenuWithSubmenu() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.section.s017")}>
      <ContextMenuTrigger>
        <Pressable>
          <div
            role="button"
            className="flex aspect-[2/0.5] w-full items-center justify-center rounded-lg border text-sm"
          >
            {t("visitor.rightClickHere")}
          </div>
        </Pressable>
        <ContextMenu>
          <ContextMenuGroup>
            <ContextMenuItem>
              {t("common.copy")}
              <ContextMenuShortcut>⌘C</ContextMenuShortcut>
            </ContextMenuItem>
            <ContextMenuItem>
              {t("examples.shared.cut")}
              <ContextMenuShortcut>⌘X</ContextMenuShortcut>
            </ContextMenuItem>
          </ContextMenuGroup>
          <ContextMenuSub>
            <ContextMenuSubTrigger>{t("examples.contextMenu.moreTools")}</ContextMenuSubTrigger>
            <ContextMenuSubContent>
              <ContextMenuGroup>
                <ContextMenuItem>{t("examples.contextMenu.savePage")}</ContextMenuItem>
                <ContextMenuItem>{t("examples.contextMenu.createShortcut")}</ContextMenuItem>
                <ContextMenuItem>{t("examples.contextMenu.nameWindow")}</ContextMenuItem>
              </ContextMenuGroup>
              <ContextMenuSeparator />
              <ContextMenuGroup>
                <ContextMenuItem>{t("examples.contextMenu.developerTools")}</ContextMenuItem>
              </ContextMenuGroup>
              <ContextMenuSeparator />
              <ContextMenuGroup>
                <ContextMenuItem variant="destructive">{t("examples.delete")}</ContextMenuItem>
              </ContextMenuGroup>
            </ContextMenuSubContent>
          </ContextMenuSub>
        </ContextMenu>
      </ContextMenuTrigger>
    </Example>
  )
}

function ContextMenuWithGroups() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.heading.h057")}>
      <ContextMenuTrigger>
        <Pressable>
          <div
            role="button"
            className="flex aspect-[2/0.5] w-full items-center justify-center rounded-lg border text-sm"
          >
            {t("visitor.rightClickHere")}
          </div>
        </Pressable>
        <ContextMenu>
          <ContextMenuGroup>
            <ContextMenuLabel>{t("examples.file")}</ContextMenuLabel>
            <ContextMenuItem>
              {t("examples.command.newFile")}
              <ContextMenuShortcut>⌘N</ContextMenuShortcut>
            </ContextMenuItem>
            <ContextMenuItem>
              {t("visitor.openFile")}
              <ContextMenuShortcut>⌘O</ContextMenuShortcut>
            </ContextMenuItem>
            <ContextMenuItem>
              {t("examples.save")}
              <ContextMenuShortcut>⌘S</ContextMenuShortcut>
            </ContextMenuItem>
          </ContextMenuGroup>
          <ContextMenuSeparator />
          <ContextMenuGroup>
            <ContextMenuLabel>{t("examples.edit")}</ContextMenuLabel>
            <ContextMenuItem>
              {t("create.undo")}
              <ContextMenuShortcut>⌘Z</ContextMenuShortcut>
            </ContextMenuItem>
            <ContextMenuItem>
              {t("create.redo")}
              <ContextMenuShortcut>⇧⌘Z</ContextMenuShortcut>
            </ContextMenuItem>
          </ContextMenuGroup>
          <ContextMenuSeparator />
          <ContextMenuGroup>
            <ContextMenuItem>
              {t("examples.shared.cut")}
              <ContextMenuShortcut>⌘X</ContextMenuShortcut>
            </ContextMenuItem>
            <ContextMenuItem>
              {t("common.copy")}
              <ContextMenuShortcut>⌘C</ContextMenuShortcut>
            </ContextMenuItem>
            <ContextMenuItem>
              {t("examples.shared.paste")}
              <ContextMenuShortcut>⌘V</ContextMenuShortcut>
            </ContextMenuItem>
          </ContextMenuGroup>
          <ContextMenuSeparator />
          <ContextMenuGroup>
            <ContextMenuItem variant="destructive">
              {t("examples.delete")}
              <ContextMenuShortcut>⌫</ContextMenuShortcut>
            </ContextMenuItem>
          </ContextMenuGroup>
        </ContextMenu>
      </ContextMenuTrigger>
    </Example>
  )
}

function ContextMenuWithCheckboxes() {
  const { t } = useTranslations()
  const [selectedKeys, setSelectedKeys] = React.useState<Selection>(
    new Set(["bookmarks-bar", "developer-tools"])
  )

  return (
    <Example title={t("examples.section.s018")}>
      <ContextMenuTrigger>
        <Pressable>
          <div
            role="button"
            className="flex aspect-[2/0.5] w-full items-center justify-center rounded-lg border text-sm"
          >
            {t("visitor.rightClickHere")}
          </div>
        </Pressable>
        <ContextMenu>
          <ContextMenuGroup
            selectionMode="multiple"
            selectedKeys={selectedKeys}
            onSelectionChange={setSelectedKeys}
          >
            <ContextMenuItem id="bookmarks-bar">
              {t("visitor.showBookmarksBar")}
            </ContextMenuItem>
            <ContextMenuItem>{t("examples.contextMenu.showFullUrLs")}</ContextMenuItem>
            <ContextMenuItem id="developer-tools">
              {t("visitor.showDeveloperTools")}
            </ContextMenuItem>
          </ContextMenuGroup>
        </ContextMenu>
      </ContextMenuTrigger>
    </Example>
  )
}

function ContextMenuWithRadio() {
  const { t } = useTranslations()
  const [user, setUser] = React.useState("pedro")
  const [theme, setTheme] = React.useState("light")

  return (
    <Example title={t("examples.section.withRadioGroup")}>
      <ContextMenuTrigger>
        <Pressable>
          <div
            role="button"
            className="flex aspect-[2/0.5] w-full items-center justify-center rounded-lg border text-sm"
          >
            {t("visitor.rightClickHere")}
          </div>
        </Pressable>
        <ContextMenu>
          <ContextMenuGroup>
            <ContextMenuLabel>{t("examples.contextMenu.people")}</ContextMenuLabel>
            <ContextMenuGroup
              selectionMode="single"
              selectedKeys={[user]}
              onSelectionChange={(keys) =>
                setUser(
                  keys === "all"
                    ? "pedro"
                    : (keys.values().next().value as string)
                )
              }
            >
              <ContextMenuItem id="pedro">Pedro Duarte</ContextMenuItem>
              <ContextMenuItem id="colm">Colm Tuite</ContextMenuItem>
            </ContextMenuGroup>
          </ContextMenuGroup>
          <ContextMenuSeparator />
          <ContextMenuGroup>
            <ContextMenuLabel>{t("create.theme")}</ContextMenuLabel>
            <ContextMenuGroup
              selectionMode="single"
              selectedKeys={theme}
              onSelectionChange={(keys) =>
                setTheme(
                  keys === "all"
                    ? "light"
                    : (keys.values().next().value as string)
                )
              }
            >
              <ContextMenuItem id="light">{t("examples.light")}</ContextMenuItem>
              <ContextMenuItem id="dark">{t("examples.dark")}</ContextMenuItem>
              <ContextMenuItem id="system">{t("examples.system")}</ContextMenuItem>
            </ContextMenuGroup>
          </ContextMenuGroup>
        </ContextMenu>
      </ContextMenuTrigger>
    </Example>
  )
}

function ContextMenuWithDestructive() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.section.s025")}>
      <ContextMenuTrigger>
        <Pressable>
          <div
            role="button"
            className="flex aspect-[2/0.5] w-full items-center justify-center rounded-lg border text-sm"
          >
            {t("visitor.rightClickHere")}
          </div>
        </Pressable>
        <ContextMenu>
          <ContextMenuGroup>
            <ContextMenuItem>
              <IconPlaceholder
                lucide="PencilIcon"
                tabler="IconPencil"
                hugeicons="EditIcon"
                phosphor="PencilIcon"
                remixicon="RiPencilLine"
              />
              {t("examples.edit")}
            </ContextMenuItem>
            <ContextMenuItem>
              <IconPlaceholder
                lucide="ShareIcon"
                tabler="IconShare"
                hugeicons="ShareIcon"
                phosphor="ShareIcon"
                remixicon="RiShareLine"
              />
              {t("create.share")}
            </ContextMenuItem>
          </ContextMenuGroup>
          <ContextMenuSeparator />
          <ContextMenuGroup>
            <ContextMenuItem>
              <IconPlaceholder
                lucide="ArchiveIcon"
                tabler="IconArchive"
                hugeicons="Archive02Icon"
                phosphor="ArchiveIcon"
                remixicon="RiArchiveLine"
              />
              {t("examples.archive")}
            </ContextMenuItem>
            <ContextMenuItem variant="destructive">
              <IconPlaceholder
                lucide="TrashIcon"
                tabler="IconTrash"
                hugeicons="DeleteIcon"
                phosphor="TrashIcon"
                remixicon="RiDeleteBinLine"
              />
              {t("examples.delete")}
            </ContextMenuItem>
          </ContextMenuGroup>
        </ContextMenu>
      </ContextMenuTrigger>
    </Example>
  )
}

function ContextMenuWithSides() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.heading.h058")} containerClassName="col-span-2">
      <div className="flex flex-wrap justify-center gap-2">
        {(
          [
            { label: "start", placement: "start top" },
            { label: "left", placement: "left top" },
            { label: "top", placement: "top start" },
            { label: "bottom", placement: "bottom start" },
            { label: "right", placement: "right top" },
            { label: "end", placement: "end top" },
          ] as const
        ).map(({ label, placement }) => (
          <ContextMenuTrigger key={placement}>
            <Pressable>
              <div
                role="button"
                className="flex aspect-[2/0.5] items-center justify-center rounded-lg border p-4 text-sm capitalize"
              >
                {label}
              </div>
            </Pressable>
            <ContextMenu placement={placement}>
              <ContextMenuGroup>
                <ContextMenuItem>{t("examples.back")}</ContextMenuItem>
                <ContextMenuItem>{t("examples.forward")}</ContextMenuItem>
                <ContextMenuItem>{t("examples.reload")}</ContextMenuItem>
              </ContextMenuGroup>
            </ContextMenu>
          </ContextMenuTrigger>
        ))}
      </div>
    </Example>
  )
}

function ContextMenuInDialog() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.section.s004")}>
      <DialogTrigger>
        <Button variant="outline">{t("examples.openDialog")}</Button>
        <Dialog>
          <DialogHeader>
            <DialogTitle>{t("examples.more.m046")}</DialogTitle>
            <DialogDescription>
              {t("examples.phrase.p027")}
            </DialogDescription>
          </DialogHeader>
          <ContextMenuTrigger>
            <Pressable>
              <div
                role="button"
                className="flex aspect-[2/0.5] w-full items-center justify-center rounded-lg border text-sm"
              >
                {t("visitor.rightClickHere")}
              </div>
            </Pressable>
            <ContextMenu>
              <ContextMenuGroup>
                <ContextMenuItem>
                  <IconPlaceholder
                    lucide="CopyIcon"
                    tabler="IconCopy"
                    hugeicons="CopyIcon"
                    phosphor="CopyIcon"
                    remixicon="RiFileCopyLine"
                  />
                  {t("common.copy")}
                </ContextMenuItem>
                <ContextMenuItem>
                  <IconPlaceholder
                    lucide="ScissorsIcon"
                    tabler="IconCut"
                    hugeicons="ScissorIcon"
                    phosphor="ScissorsIcon"
                    remixicon="RiScissorsLine"
                  />
                  {t("examples.shared.cut")}
                </ContextMenuItem>
                <ContextMenuItem>
                  <IconPlaceholder
                    lucide="ClipboardPasteIcon"
                    tabler="IconClipboard"
                    hugeicons="ClipboardIcon"
                    phosphor="ClipboardIcon"
                    remixicon="RiClipboardLine"
                  />
                  {t("examples.shared.paste")}
                </ContextMenuItem>
              </ContextMenuGroup>
              <ContextMenuSeparator />
              <ContextMenuSub>
                <ContextMenuSubTrigger>{t("examples.buttonGroup.moreOptions")}</ContextMenuSubTrigger>
                <ContextMenuSubContent>
                  <ContextMenuGroup>
                    <ContextMenuItem>{t("examples.contextMenu.savePage")}</ContextMenuItem>
                    <ContextMenuItem>{t("examples.contextMenu.createShortcut")}</ContextMenuItem>
                    <ContextMenuItem>{t("examples.contextMenu.nameWindow")}</ContextMenuItem>
                  </ContextMenuGroup>
                  <ContextMenuSeparator />
                  <ContextMenuGroup>
                    <ContextMenuItem>{t("examples.contextMenu.developerTools")}</ContextMenuItem>
                  </ContextMenuGroup>
                </ContextMenuSubContent>
              </ContextMenuSub>
              <ContextMenuSeparator />
              <ContextMenuGroup>
                <ContextMenuItem variant="destructive">
                  <IconPlaceholder
                    lucide="TrashIcon"
                    tabler="IconTrash"
                    hugeicons="DeleteIcon"
                    phosphor="TrashIcon"
                    remixicon="RiDeleteBinLine"
                  />
                  {t("examples.delete")}
                </ContextMenuItem>
              </ContextMenuGroup>
            </ContextMenu>
          </ContextMenuTrigger>
        </Dialog>
      </DialogTrigger>
    </Example>
  )
}

function ContextMenuWithInset() {
  const { t } = useTranslations()
  const [selectedKeys, setSelectedKeys] = React.useState<Selection>(
    new Set(["bookmarks"])
  )
  const [theme, setTheme] = React.useState("system")

  return (
    <Example title={t("examples.section.s019")}>
      <ContextMenuTrigger>
        <Pressable>
          <div
            role="button"
            className="flex aspect-[2/0.5] w-full items-center justify-center rounded-lg border text-sm"
          >
            {t("visitor.rightClickHere")}
          </div>
        </Pressable>
        <ContextMenu className="w-44">
          <ContextMenuGroup>
            <ContextMenuLabel>{t("examples.actions")}</ContextMenuLabel>
            <ContextMenuItem>
              <IconPlaceholder
                lucide="CopyIcon"
                tabler="IconCopy"
                hugeicons="CopyIcon"
                phosphor="CopyIcon"
                remixicon="RiFileCopyLine"
              />
              {t("common.copy")}
            </ContextMenuItem>
            <ContextMenuItem>
              <IconPlaceholder
                lucide="ScissorsIcon"
                tabler="IconCut"
                hugeicons="ScissorIcon"
                phosphor="ScissorsIcon"
                remixicon="RiScissorsLine"
              />
              {t("examples.shared.cut")}
            </ContextMenuItem>
            <ContextMenuItem inset>{t("examples.shared.paste")}</ContextMenuItem>
          </ContextMenuGroup>
          <ContextMenuSeparator />
          <ContextMenuGroup
            selectionMode="multiple"
            selectedKeys={selectedKeys}
            onSelectionChange={setSelectedKeys}
          >
            <ContextMenuLabel inset>{t("create.appearance")}</ContextMenuLabel>
            <ContextMenuItem inset id="bookmarks">
              {t("examples.menubar.bookmarks")}
            </ContextMenuItem>
            <ContextMenuItem inset id="urls">
              {t("examples.menubar.fullUrLs")}
            </ContextMenuItem>
          </ContextMenuGroup>
          <ContextMenuSeparator />
          <ContextMenuGroup
            selectionMode="single"
            selectedKeys={[theme]}
            onSelectionChange={(keys) =>
              setTheme(
                keys === "all"
                  ? "system"
                  : (keys.values().next().value as string)
              )
            }
          >
            <ContextMenuLabel inset>{t("create.theme")}</ContextMenuLabel>
            <ContextMenuItem inset id="light">
              {t("examples.light")}
            </ContextMenuItem>
            <ContextMenuItem inset id="dark">
              {t("examples.dark")}
            </ContextMenuItem>
            <ContextMenuItem inset id="system">
              {t("examples.system")}
            </ContextMenuItem>
          </ContextMenuGroup>
          <ContextMenuSeparator />
          <ContextMenuSub>
            <ContextMenuSubTrigger inset>{t("examples.buttonGroup.moreOptions")}</ContextMenuSubTrigger>
            <ContextMenuSubContent>
              <ContextMenuGroup>
                <ContextMenuItem>{t("examples.contextMenu.savePage")}</ContextMenuItem>
                <ContextMenuItem>{t("examples.contextMenu.createShortcut")}</ContextMenuItem>
              </ContextMenuGroup>
            </ContextMenuSubContent>
          </ContextMenuSub>
        </ContextMenu>
      </ContextMenuTrigger>
    </Example>
  )
}
