"use client"

import { useTranslations } from "@/lib/i18n/use-translations"

import * as React from "react"
import type { Selection } from "react-aria-components"

import {
  Example,
  ExampleWrapper,
} from "@/registry/bases/aria/components/example"
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/registry/bases/aria/ui/avatar"
import { Button } from "@/registry/bases/aria/ui/button"
import {
  Dialog,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/registry/bases/aria/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/registry/bases/aria/ui/dropdown-menu"
import { IconPlaceholder } from "@/app/(create)/components/icon-placeholder"

export default function DropdownMenuExample() {
  return (
    <ExampleWrapper>
      <DropdownMenuBasic />
      <DropdownMenuComplex />
      <DropdownMenuSides />
      <DropdownMenuWithIcons />
      <DropdownMenuWithShortcuts />
      <DropdownMenuWithSubmenu />
      <DropdownMenuWithCheckboxes />
      <DropdownMenuWithCheckboxesIcons />
      <DropdownMenuWithRadio />
      <DropdownMenuWithRadioIcons />
      <DropdownMenuWithDestructive />
      <DropdownMenuWithAvatar />
      <DropdownMenuInDialog />
      <DropdownMenuWithInset />
    </ExampleWrapper>
  )
}

function DropdownMenuBasic() {
  const { t } = useTranslations()
  return (
    <Example title={t("visitor.basic")}>
      <DropdownMenuTrigger>
        <Button variant="outline" className="w-fit">
          {t("create.open")}
        </Button>
        <DropdownMenu>
          <DropdownMenuGroup>
            <DropdownMenuLabel>{t("examples.myAccount")}</DropdownMenuLabel>
            <DropdownMenuItem>{t("examples.profile")}</DropdownMenuItem>
            <DropdownMenuItem>{t("examples.billing")}</DropdownMenuItem>
            <DropdownMenuItem>{t("examples.settings")}</DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuItem>GitHub</DropdownMenuItem>
          <DropdownMenuItem>{t("homeCards.support")}</DropdownMenuItem>
          <DropdownMenuItem isDisabled>API</DropdownMenuItem>
        </DropdownMenu>
      </DropdownMenuTrigger>
    </Example>
  )
}

function DropdownMenuSides() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.section.s003")} containerClassName="col-span-2">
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
          <DropdownMenuTrigger key={placement}>
            <Button variant="outline" className="w-fit capitalize">
              {label}
            </Button>
            <DropdownMenu placement={placement}>
              <DropdownMenuGroup>
                <DropdownMenuItem>{t("examples.profile")}</DropdownMenuItem>
                <DropdownMenuItem>{t("examples.billing")}</DropdownMenuItem>
                <DropdownMenuItem>{t("examples.settings")}</DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenu>
          </DropdownMenuTrigger>
        ))}
      </div>
    </Example>
  )
}

function DropdownMenuWithIcons() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.section.s001")}>
      <DropdownMenuTrigger>
        <Button variant="outline" className="w-fit">
          {t("create.open")}
        </Button>
        <DropdownMenu>
          <DropdownMenuItem>
            <IconPlaceholder
              lucide="UserIcon"
              tabler="IconUser"
              hugeicons="UserIcon"
              phosphor="UserIcon"
              remixicon="RiUserLine"
            />
            {t("examples.profile")}
          </DropdownMenuItem>
          <DropdownMenuItem>
            <IconPlaceholder
              lucide="CreditCardIcon"
              tabler="IconCreditCard"
              hugeicons="CreditCardIcon"
              phosphor="CreditCardIcon"
              remixicon="RiBankCardLine"
            />
            {t("examples.billing")}
          </DropdownMenuItem>
          <DropdownMenuItem>
            <IconPlaceholder
              lucide="SettingsIcon"
              tabler="IconSettings"
              hugeicons="SettingsIcon"
              phosphor="GearIcon"
              remixicon="RiSettingsLine"
            />
            {t("examples.settings")}
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem variant="destructive">
            <IconPlaceholder
              lucide="LogOutIcon"
              tabler="IconLogout"
              hugeicons="LogoutIcon"
              phosphor="SignOutIcon"
              remixicon="RiLogoutBoxLine"
            />
            {t("examples.logOut")}
          </DropdownMenuItem>
        </DropdownMenu>
      </DropdownMenuTrigger>
    </Example>
  )
}

function DropdownMenuWithShortcuts() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.section.s011")}>
      <DropdownMenuTrigger>
        <Button variant="outline" className="w-fit">
          {t("create.open")}
        </Button>
        <DropdownMenu>
          <DropdownMenuGroup>
            <DropdownMenuLabel>{t("examples.myAccount")}</DropdownMenuLabel>
            <DropdownMenuItem>
              {t("examples.profile")}
              <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
            </DropdownMenuItem>
            <DropdownMenuItem>
              {t("examples.billing")}
              <DropdownMenuShortcut>⌘B</DropdownMenuShortcut>
            </DropdownMenuItem>
            <DropdownMenuItem>
              {t("examples.settings")}
              <DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
            </DropdownMenuItem>
            <DropdownMenuItem>
              {t("visitor.keyboardShortcuts2")}
              <DropdownMenuShortcut>⌘K</DropdownMenuShortcut>
            </DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuItem>
            {t("examples.logOut")}
            <DropdownMenuShortcut>⇧⌘Q</DropdownMenuShortcut>
          </DropdownMenuItem>
        </DropdownMenu>
      </DropdownMenuTrigger>
    </Example>
  )
}

function DropdownMenuWithSubmenu() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.section.s017")}>
      <DropdownMenuTrigger>
        <Button variant="outline" className="w-fit">
          {t("create.open")}
        </Button>
        <DropdownMenu>
          <DropdownMenuGroup>
            <DropdownMenuItem>{t("examples.team")}</DropdownMenuItem>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>{t("examples.dropdownMenu.inviteUsers")}</DropdownMenuSubTrigger>

              <DropdownMenuSubContent>
                <DropdownMenuItem>{t("examples.email")}</DropdownMenuItem>
                <DropdownMenuItem>{t("examples.message")}</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>{t("examples.dropdownMenu.more")}</DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuSub>
            <DropdownMenuItem>
              {t("ui.tasks.newTeam")}
              <DropdownMenuShortcut>⌘+T</DropdownMenuShortcut>
            </DropdownMenuItem>
          </DropdownMenuGroup>
        </DropdownMenu>
      </DropdownMenuTrigger>
    </Example>
  )
}

function DropdownMenuWithCheckboxes() {
  const { t } = useTranslations()
  const [selectedKeys, setSelectedKeys] = React.useState<Selection>(
    new Set(["status-bar"])
  )

  return (
    <Example title={t("examples.section.s018")}>
      <DropdownMenuTrigger>
        <Button variant="outline" className="w-fit">
          {t("examples.dropdownMenu.checkboxes")}
        </Button>
        <DropdownMenu className="min-w-40">
          <DropdownMenuGroup
            selectionMode="multiple"
            selectedKeys={selectedKeys}
            onSelectionChange={setSelectedKeys}
          >
            <DropdownMenuLabel>{t("create.appearance")}</DropdownMenuLabel>
            <DropdownMenuItem id="status-bar">
              <IconPlaceholder
                lucide="LayoutIcon"
                tabler="IconLayout"
                hugeicons="LayoutIcon"
                phosphor="LayoutIcon"
                remixicon="RiLayoutLine"
              />
              {t("examples.dropdownMenu.statusBar")}
            </DropdownMenuItem>
            <DropdownMenuItem id="activity-bar" isDisabled>
              <IconPlaceholder
                lucide="ActivityIcon"
                tabler="IconActivity"
                hugeicons="ActivityIcon"
                phosphor="ActivityIcon"
                remixicon="RiPulseLine"
              />
              {t("visitor.activityBar")}
            </DropdownMenuItem>
            <DropdownMenuItem id="panel">
              <IconPlaceholder
                lucide="PanelLeftIcon"
                tabler="IconLayoutSidebar"
                hugeicons="LayoutLeftIcon"
                phosphor="SidebarIcon"
                remixicon="RiSideBarLine"
              />
              {t("examples.dropdownMenu.panel")}
            </DropdownMenuItem>
          </DropdownMenuGroup>
        </DropdownMenu>
      </DropdownMenuTrigger>
    </Example>
  )
}

function DropdownMenuWithRadio() {
  const { t } = useTranslations()
  const [position, setPosition] = React.useState("bottom")

  return (
    <Example title={t("examples.section.withRadioGroup")}>
      <DropdownMenuTrigger>
        <Button variant="outline" className="w-fit">
          {t("examples.phrase.p002")}
        </Button>
        <DropdownMenu>
          <DropdownMenuGroup
            selectionMode="single"
            selectedKeys={[position]}
            onSelectionChange={(keys) =>
              setPosition(
                keys === "all"
                  ? "bottom"
                  : (keys.values().next().value as string)
              )
            }
          >
            <DropdownMenuLabel>{t("examples.dropdownMenu.panelPosition")}</DropdownMenuLabel>
            <DropdownMenuItem id="top">
              <IconPlaceholder
                lucide="ArrowUpIcon"
                tabler="IconArrowUp"
                hugeicons="ArrowUp01Icon"
                phosphor="ArrowUpIcon"
                remixicon="RiArrowUpLine"
              />
              {t("examples.dropdownMenu.top")}
            </DropdownMenuItem>
            <DropdownMenuItem id="bottom">
              <IconPlaceholder
                lucide="ArrowDownIcon"
                tabler="IconArrowDown"
                hugeicons="ArrowDown01Icon"
                phosphor="ArrowDownIcon"
                remixicon="RiArrowDownLine"
              />
              {t("examples.dropdownMenu.bottom")}
            </DropdownMenuItem>
            <DropdownMenuItem id="right" isDisabled>
              <IconPlaceholder
                lucide="ArrowRightIcon"
                tabler="IconArrowRight"
                hugeicons="ArrowRight01Icon"
                phosphor="ArrowRightIcon"
                remixicon="RiArrowRightLine"
              />
              {t("examples.dropdownMenu.right")}
            </DropdownMenuItem>
          </DropdownMenuGroup>
        </DropdownMenu>
      </DropdownMenuTrigger>
    </Example>
  )
}

function DropdownMenuWithCheckboxesIcons() {
  const { t } = useTranslations()
  const [selectedKeys, setSelectedKeys] = React.useState<Selection>(
    new Set(["email", "push"])
  )

  return (
    <Example title={t("examples.section.s033")}>
      <DropdownMenuTrigger>
        <Button variant="outline" className="w-fit">
          {t("examples.notifications")}
        </Button>
        <DropdownMenu className="min-w-56">
          <DropdownMenuGroup
            selectionMode="multiple"
            selectedKeys={selectedKeys}
            onSelectionChange={setSelectedKeys}
          >
            <DropdownMenuLabel>{t("examples.shared.notificationPreferences")}</DropdownMenuLabel>
            <DropdownMenuItem id="email">
              <IconPlaceholder
                lucide="MailIcon"
                tabler="IconMail"
                hugeicons="MailIcon"
                phosphor="EnvelopeIcon"
                remixicon="RiMailLine"
              />
              {t("visitor.emailNotifications")}
            </DropdownMenuItem>
            <DropdownMenuItem id="sms">
              <IconPlaceholder
                lucide="MessageSquareIcon"
                tabler="IconMessage"
                hugeicons="MessageIcon"
                phosphor="ChatCircleIcon"
                remixicon="RiChat1Line"
              />
              {t("visitor.smsNotifications")}
            </DropdownMenuItem>
            <DropdownMenuItem id="push">
              <IconPlaceholder
                lucide="BellIcon"
                tabler="IconBell"
                hugeicons="NotificationIcon"
                phosphor="BellIcon"
                remixicon="RiNotificationLine"
              />
              {t("visitor.pushNotifications")}
            </DropdownMenuItem>
          </DropdownMenuGroup>
        </DropdownMenu>
      </DropdownMenuTrigger>
    </Example>
  )
}

function DropdownMenuWithRadioIcons() {
  const { t } = useTranslations()
  const [paymentMethod, setPaymentMethod] = React.useState("card")

  return (
    <Example title={t("examples.section.s034")}>
      <DropdownMenuTrigger>
        <Button variant="outline" className="w-fit">
          {t("examples.shared.paymentMethod")}
        </Button>
        <DropdownMenu className="min-w-56">
          <DropdownMenuGroup
            selectionMode="single"
            selectedKeys={[paymentMethod]}
            onSelectionChange={(keys) =>
              setPaymentMethod(
                keys === "all" ? "card" : (keys.values().next().value as string)
              )
            }
          >
            <DropdownMenuLabel>{t("examples.dropdownMenu.selectPaymentMethod")}</DropdownMenuLabel>
            <DropdownMenuItem id="card">
              <IconPlaceholder
                lucide="CreditCardIcon"
                tabler="IconCreditCard"
                hugeicons="CreditCardIcon"
                phosphor="CreditCardIcon"
                remixicon="RiBankCardLine"
              />
              {t("examples.phrase.p003")}
            </DropdownMenuItem>
            <DropdownMenuItem id="paypal">
              <IconPlaceholder
                lucide="WalletIcon"
                tabler="IconWallet"
                hugeicons="WalletIcon"
                phosphor="WalletIcon"
                remixicon="RiWalletLine"
              />
              PayPal
            </DropdownMenuItem>
            <DropdownMenuItem id="bank">
              <IconPlaceholder
                lucide="Building2Icon"
                tabler="IconBuildingBank"
                hugeicons="BankIcon"
                phosphor="BankIcon"
                remixicon="RiBankLine"
              />
              {t("ui.receivingMethod.bankTransfer")}
            </DropdownMenuItem>
          </DropdownMenuGroup>
        </DropdownMenu>
      </DropdownMenuTrigger>
    </Example>
  )
}

function DropdownMenuWithDestructive() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.section.s025")}>
      <DropdownMenuTrigger>
        <Button variant="outline" className="w-fit">
          {t("examples.actions")}
        </Button>
        <DropdownMenu>
          <DropdownMenuItem>
            <IconPlaceholder
              lucide="PencilIcon"
              tabler="IconPencil"
              hugeicons="EditIcon"
              phosphor="PencilIcon"
              remixicon="RiPencilLine"
            />
            {t("examples.edit")}
          </DropdownMenuItem>
          <DropdownMenuItem>
            <IconPlaceholder
              lucide="ShareIcon"
              tabler="IconShare"
              hugeicons="ShareIcon"
              phosphor="ShareIcon"
              remixicon="RiShareLine"
            />
            {t("create.share")}
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem>
            <IconPlaceholder
              lucide="ArchiveIcon"
              tabler="IconArchive"
              hugeicons="Archive02Icon"
              phosphor="ArchiveIcon"
              remixicon="RiArchiveLine"
            />
            {t("examples.archive")}
          </DropdownMenuItem>
          <DropdownMenuItem variant="destructive">
            <IconPlaceholder
              lucide="TrashIcon"
              tabler="IconTrash"
              hugeicons="DeleteIcon"
              phosphor="TrashIcon"
              remixicon="RiDeleteBinLine"
            />
            {t("examples.delete")}
          </DropdownMenuItem>
        </DropdownMenu>
      </DropdownMenuTrigger>
    </Example>
  )
}

function DropdownMenuWithAvatar() {
  const { t } = useTranslations()
  const menuContent = (
    <>
      <DropdownMenuGroup>
        <DropdownMenuItem>
          <IconPlaceholder
            lucide="BadgeCheckIcon"
            tabler="IconRosetteDiscountCheck"
            hugeicons="CheckmarkBadgeIcon"
            phosphor="CheckCircleIcon"
            remixicon="RiCheckboxCircleLine"
          />
          {t("examples.account")}
        </DropdownMenuItem>
        <DropdownMenuItem>
          <IconPlaceholder
            lucide="CreditCardIcon"
            tabler="IconCreditCard"
            hugeicons="CreditCardIcon"
            phosphor="CreditCardIcon"
            remixicon="RiBankCardLine"
          />
          {t("examples.billing")}
        </DropdownMenuItem>
        <DropdownMenuItem>
          <IconPlaceholder
            lucide="BellIcon"
            tabler="IconBell"
            hugeicons="NotificationIcon"
            phosphor="BellIcon"
            remixicon="RiNotificationLine"
          />
          {t("examples.notifications")}
        </DropdownMenuItem>
      </DropdownMenuGroup>
      <DropdownMenuSeparator />
      <DropdownMenuItem>
        <IconPlaceholder
          lucide="LogOutIcon"
          tabler="IconLogout"
          hugeicons="LogoutIcon"
          phosphor="SignOutIcon"
          remixicon="RiLogoutBoxLine"
        />
        {t("visitor.signOut")}
      </DropdownMenuItem>
    </>
  )

  return (
    <Example title={t("examples.heading.h010")}>
      <div className="flex items-center justify-between gap-4">
        <DropdownMenuTrigger>
          <Button
            variant="outline"
            className="h-12 justify-start px-2 md:max-w-[200px] style-sera:font-normal style-sera:tracking-normal style-sera:normal-case"
          >
            <Avatar>
              <AvatarImage src="https://github.com/shadcn.png" alt="Shadcn" />
              <AvatarFallback className="rounded-lg">CN</AvatarFallback>
            </Avatar>
            <div className="grid flex-1 text-left text-sm leading-tight">
              <span className="truncate font-semibold">shadcn</span>
              <span className="truncate text-xs text-muted-foreground">
                shadcn@example.com
              </span>
            </div>
            <IconPlaceholder
              lucide="ChevronsUpDownIcon"
              tabler="IconSelector"
              hugeicons="UnfoldMoreIcon"
              phosphor="CaretUpDownIcon"
              remixicon="RiArrowUpDownLine"
              className="ml-auto text-muted-foreground"
            />
          </Button>
          <DropdownMenu className="w-(--anchor-width) min-w-56">
            {menuContent}
          </DropdownMenu>
        </DropdownMenuTrigger>

        <DropdownMenuTrigger>
          <Button variant="ghost" size="icon" className="rounded-full">
            <Avatar>
              <AvatarImage src="https://github.com/shadcn.png" alt="shadcn" />
              <AvatarFallback>LR</AvatarFallback>
            </Avatar>
          </Button>
          <DropdownMenu placement="top end">{menuContent}</DropdownMenu>
        </DropdownMenuTrigger>
      </div>
    </Example>
  )
}

function DropdownMenuInDialog() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.section.s004")}>
      <DialogTrigger>
        <Button variant="outline">{t("examples.openDialog")}</Button>
        <Dialog>
          <DialogHeader>
            <DialogTitle>{t("examples.more.m002")}</DialogTitle>
            <DialogDescription>
              {t("examples.phrase.p004")}
            </DialogDescription>
          </DialogHeader>

          <DropdownMenuTrigger>
            <Button variant="outline" className="w-fit">
              {t("examples.openMenuCapital")}
            </Button>
            <DropdownMenu>
              <DropdownMenuItem>
                <IconPlaceholder
                  lucide="CopyIcon"
                  tabler="IconCopy"
                  hugeicons="CopyIcon"
                  phosphor="CopyIcon"
                  remixicon="RiFileCopyLine"
                />
                {t("common.copy")}
              </DropdownMenuItem>
              <DropdownMenuItem>
                <IconPlaceholder
                  lucide="ScissorsIcon"
                  tabler="IconCut"
                  hugeicons="ScissorIcon"
                  phosphor="ScissorsIcon"
                  remixicon="RiScissorsLine"
                />
                {t("examples.shared.cut")}
              </DropdownMenuItem>
              <DropdownMenuItem>
                <IconPlaceholder
                  lucide="ClipboardPasteIcon"
                  tabler="IconClipboard"
                  hugeicons="ClipboardIcon"
                  phosphor="ClipboardIcon"
                  remixicon="RiClipboardLine"
                />
                {t("examples.shared.paste")}
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuSub>
                <DropdownMenuSubTrigger>{t("examples.buttonGroup.moreOptions")}</DropdownMenuSubTrigger>

                <DropdownMenuSubContent>
                  <DropdownMenuItem>{t("examples.contextMenu.savePage")}</DropdownMenuItem>
                  <DropdownMenuItem>{t("examples.contextMenu.createShortcut")}</DropdownMenuItem>
                  <DropdownMenuItem>{t("examples.contextMenu.nameWindow")}</DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>{t("examples.contextMenu.developerTools")}</DropdownMenuItem>
                </DropdownMenuSubContent>
              </DropdownMenuSub>
              <DropdownMenuSeparator />
              <DropdownMenuItem variant="destructive">
                <IconPlaceholder
                  lucide="TrashIcon"
                  tabler="IconTrash"
                  hugeicons="DeleteIcon"
                  phosphor="TrashIcon"
                  remixicon="RiDeleteBinLine"
                />
                {t("examples.delete")}
              </DropdownMenuItem>
            </DropdownMenu>
          </DropdownMenuTrigger>
        </Dialog>
      </DialogTrigger>
    </Example>
  )
}

function DropdownMenuWithInset() {
  const { t } = useTranslations()
  const [selectedKeys, setSelectedKeys] = React.useState<Selection>(
    new Set(["bookmarks"])
  )
  const [theme, setTheme] = React.useState("system")

  return (
    <Example title={t("examples.section.s019")}>
      <DropdownMenuTrigger>
        <Button variant="outline" className="w-fit">
          {t("create.open")}
        </Button>
        <DropdownMenu className="w-44">
          <DropdownMenuGroup>
            <DropdownMenuLabel>{t("examples.actions")}</DropdownMenuLabel>
            <DropdownMenuItem>
              <IconPlaceholder
                lucide="CopyIcon"
                tabler="IconCopy"
                hugeicons="CopyIcon"
                phosphor="CopyIcon"
                remixicon="RiFileCopyLine"
              />
              {t("common.copy")}
            </DropdownMenuItem>
            <DropdownMenuItem>
              <IconPlaceholder
                lucide="ScissorsIcon"
                tabler="IconCut"
                hugeicons="ScissorIcon"
                phosphor="ScissorsIcon"
                remixicon="RiScissorsLine"
              />
              {t("examples.shared.cut")}
            </DropdownMenuItem>
            <DropdownMenuItem inset>{t("examples.shared.paste")}</DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuGroup
            selectionMode="multiple"
            selectedKeys={selectedKeys}
            onSelectionChange={setSelectedKeys}
          >
            <DropdownMenuLabel inset>{t("create.appearance")}</DropdownMenuLabel>
            <DropdownMenuItem inset id="bookmarks">
              {t("examples.menubar.bookmarks")}
            </DropdownMenuItem>
            <DropdownMenuItem inset id="urls">
              {t("examples.menubar.fullUrLs")}
            </DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuGroup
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
            <DropdownMenuLabel inset>{t("create.theme")}</DropdownMenuLabel>
            <DropdownMenuItem inset id="light">
              {t("examples.light")}
            </DropdownMenuItem>
            <DropdownMenuItem inset id="dark">
              {t("examples.dark")}
            </DropdownMenuItem>
            <DropdownMenuItem inset id="system">
              {t("examples.system")}
            </DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuSub>
            <DropdownMenuSubTrigger inset>{t("examples.buttonGroup.moreOptions")}</DropdownMenuSubTrigger>

            <DropdownMenuSubContent>
              <DropdownMenuGroup>
                <DropdownMenuItem>{t("examples.contextMenu.savePage")}</DropdownMenuItem>
                <DropdownMenuItem>{t("examples.contextMenu.createShortcut")}</DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenuSubContent>
          </DropdownMenuSub>
        </DropdownMenu>
      </DropdownMenuTrigger>
    </Example>
  )
}

function DropdownMenuComplex() {
  const { t } = useTranslations()
  const [selectedKeys, setSelectedKeys] = React.useState<Selection>(
    new Set(["sidebar"])
  )

  return (
    <Example title={t("examples.section.s035")}>
      <DropdownMenuTrigger>
        <Button variant="outline" className="w-fit">
          {t("examples.dropdownMenu.complexMenu")}
        </Button>
        <DropdownMenu className="w-56">
          <DropdownMenuGroup>
            <DropdownMenuLabel>{t("examples.myAccount")}</DropdownMenuLabel>
            <DropdownMenuItem>
              <IconPlaceholder
                lucide="UserIcon"
                tabler="IconUser"
                hugeicons="UserIcon"
                phosphor="UserIcon"
                remixicon="RiUserLine"
              />
              {t("examples.profile")}
              <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <IconPlaceholder
                lucide="CreditCardIcon"
                tabler="IconCreditCard"
                hugeicons="CreditCardIcon"
                phosphor="CreditCardIcon"
                remixicon="RiBankCardLine"
              />
              {t("examples.billing")}
              <DropdownMenuShortcut>⌘B</DropdownMenuShortcut>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <IconPlaceholder
                lucide="SettingsIcon"
                tabler="IconSettings"
                hugeicons="SettingsIcon"
                phosphor="GearIcon"
                remixicon="RiSettingsLine"
              />
              {t("examples.settings")}
              <DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
            </DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuGroup
            selectionMode="multiple"
            selectedKeys={selectedKeys}
            onSelectionChange={setSelectedKeys}
          >
            <DropdownMenuLabel>{t("examples.view")}</DropdownMenuLabel>
            <DropdownMenuItem id="sidebar">
              <IconPlaceholder
                lucide="PanelLeftIcon"
                tabler="IconLayoutSidebar"
                hugeicons="LayoutLeftIcon"
                phosphor="SidebarIcon"
                remixicon="RiSideBarLine"
              />
              {t("blocks.sidebar")}
            </DropdownMenuItem>
            <DropdownMenuItem id="status-bar">
              <IconPlaceholder
                lucide="LayoutIcon"
                tabler="IconLayout"
                hugeicons="LayoutIcon"
                phosphor="LayoutIcon"
                remixicon="RiLayoutLine"
              />
              {t("examples.dropdownMenu.statusBar")}
            </DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>
                <IconPlaceholder
                  lucide="UsersIcon"
                  tabler="IconUsers"
                  hugeicons="UserGroupIcon"
                  phosphor="UsersIcon"
                  remixicon="RiTeamLine"
                />
                {t("examples.phrase.p005")}
              </DropdownMenuSubTrigger>

              <DropdownMenuSubContent>
                <DropdownMenuGroup>
                  <DropdownMenuItem>
                    <IconPlaceholder
                      lucide="MailIcon"
                      tabler="IconMail"
                      hugeicons="MailIcon"
                      phosphor="EnvelopeIcon"
                      remixicon="RiMailLine"
                    />
                    {t("examples.email")}
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <IconPlaceholder
                      lucide="MessageSquareIcon"
                      tabler="IconMessage"
                      hugeicons="MessageIcon"
                      phosphor="ChatCircleIcon"
                      remixicon="RiChat1Line"
                    />
                    {t("examples.message")}
                  </DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  <DropdownMenuItem>
                    <IconPlaceholder
                      lucide="PlusCircleIcon"
                      tabler="IconCirclePlus"
                      hugeicons="AddCircleIcon"
                      phosphor="PlusCircleIcon"
                      remixicon="RiAddCircleLine"
                    />
                    {t("examples.dropdownMenu.more")}
                  </DropdownMenuItem>
                </DropdownMenuGroup>
              </DropdownMenuSubContent>
            </DropdownMenuSub>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            <DropdownMenuItem>
              <IconPlaceholder
                lucide="HelpCircleIcon"
                tabler="IconHelpCircle"
                hugeicons="HelpCircleIcon"
                phosphor="QuestionIcon"
                remixicon="RiQuestionLine"
              />
              {t("homeCards.support")}
            </DropdownMenuItem>
            <DropdownMenuItem variant="destructive">
              <IconPlaceholder
                lucide="LogOutIcon"
                tabler="IconLogout"
                hugeicons="LogoutIcon"
                phosphor="SignOutIcon"
                remixicon="RiLogoutBoxLine"
              />
              {t("visitor.signOut")}
              <DropdownMenuShortcut>⇧⌘Q</DropdownMenuShortcut>
            </DropdownMenuItem>
          </DropdownMenuGroup>
        </DropdownMenu>
      </DropdownMenuTrigger>
    </Example>
  )
}
