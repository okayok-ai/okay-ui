"use client"

import { useTranslations } from "@/lib/i18n/use-translations"

import * as React from "react"
import type { Selection } from "react-aria-components"

import {
  Example,
  ExampleWrapper,
} from "@/registry/bases/aria/components/example"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/registry/bases/aria/ui/alert-dialog"
import { Badge } from "@/registry/bases/aria/ui/badge"
import { Button } from "@/registry/bases/aria/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/registry/bases/aria/ui/card"
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/registry/bases/aria/ui/combobox"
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
import { Field, FieldGroup, FieldLabel } from "@/registry/bases/aria/ui/field"
import { Input } from "@/registry/bases/aria/ui/input"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/registry/bases/aria/ui/select"
import { Textarea } from "@/registry/bases/aria/ui/textarea"
import { IconPlaceholder } from "@/app/(create)/components/icon-placeholder"

export function ComponentExample() {
  return (
    <ExampleWrapper>
      <CardExample />
      <FormExample />
    </ExampleWrapper>
  )
}

function CardExample() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.questionnaire.card")} className="items-center justify-center">
      <Card className="relative w-full max-w-sm overflow-hidden pt-0">
        <div className="absolute inset-0 z-30 aspect-video bg-primary opacity-50 mix-blend-color" />
        <img
          src="https://images.unsplash.com/photo-1604076850742-4c7221f3101b?q=80&w=1887&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="Photo by mymind on Unsplash"
          title={t("ui.observabilityCard.photoMymindUnsplash")}
          className="relative z-20 aspect-video w-full object-cover brightness-60 grayscale"
        />
        <CardHeader>
          <CardTitle>{t("ui.observabilityCard.observabilityPlusReplacingMonitoring")}</CardTitle>
          <CardDescription>
            Switch to the improved way to explore your data, with natural
            language. Monitoring will no longer be available on the Pro plan in
            November, 2025
          </CardDescription>
        </CardHeader>
        <CardFooter>
          <AlertDialogTrigger>
            <Button>
              <IconPlaceholder
                lucide="PlusIcon"
                tabler="IconPlus"
                hugeicons="PlusSignIcon"
                phosphor="PlusIcon"
                remixicon="RiAddLine"
                data-icon="inline-start"
              />
              {t("examples.showDialog")}
            </Button>
            <AlertDialog size="sm">
              <AlertDialogHeader>
                <AlertDialogMedia>
                  <IconPlaceholder
                    lucide="BluetoothIcon"
                    tabler="IconBluetooth"
                    hugeicons="BluetoothIcon"
                    phosphor="BluetoothIcon"
                    remixicon="RiBluetoothLine"
                  />
                </AlertDialogMedia>
                <AlertDialogTitle>{t("homeCards.allowAccessory")}</AlertDialogTitle>
                <AlertDialogDescription>
                  Do you want to allow the USB accessory to connect to this
                  device?
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>{t("examples.item.dontAllow")}</AlertDialogCancel>
                <AlertDialogAction>{t("homeCards.allow")}</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialog>
          </AlertDialogTrigger>
          <Badge variant="secondary" className="ml-auto">
            {t("ui.observabilityCard.warning")}
          </Badge>
        </CardFooter>
      </Card>
    </Example>
  )
}

const frameworks = [
  "Next.js",
  "SvelteKit",
  "Nuxt.js",
  "Remix",
  "Astro",
] as const

const roleItems = [
  { label: "Developer", value: "developer" },
  { label: "Designer", value: "designer" },
  { label: "Manager", value: "manager" },
  { label: "Other", value: "other" },
]

function FormExample() {
  const { t } = useTranslations()
  const [notifications, setNotifications] = React.useState<Selection>(
    new Set(["email", "push"])
  )
  const [view, setView] = React.useState<Selection>(new Set(["sidebar"]))
  const [theme, setTheme] = React.useState("light")

  return (
    <Example title={t("examples.section.s008")}>
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>{t("examples.more.m047")}</CardTitle>
          <CardDescription>{t("examples.more.m048")}</CardDescription>
          <CardAction>
            <DropdownMenuTrigger>
              <Button variant="ghost" size="icon">
                <IconPlaceholder
                  lucide="MoreVerticalIcon"
                  tabler="IconDotsVertical"
                  hugeicons="MoreVerticalCircle01Icon"
                  phosphor="DotsThreeVerticalIcon"
                  remixicon="RiMore2Line"
                />
                <span className="sr-only">{t("examples.dropdownMenu.moreOptions")}</span>
              </Button>
              <DropdownMenu placement="bottom end" className="w-56">
                <DropdownMenuGroup>
                  <DropdownMenuLabel>{t("examples.file")}</DropdownMenuLabel>
                  <DropdownMenuItem>
                    <IconPlaceholder
                      lucide="FileIcon"
                      tabler="IconFile"
                      hugeicons="FileIcon"
                      phosphor="FileIcon"
                      remixicon="RiFileLine"
                    />
                    {t("examples.command.newFile")}
                    <DropdownMenuShortcut>⌘N</DropdownMenuShortcut>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <IconPlaceholder
                      lucide="FolderIcon"
                      tabler="IconFolder"
                      hugeicons="FolderIcon"
                      phosphor="FolderIcon"
                      remixicon="RiFolderLine"
                    />
                    {t("examples.command.newFolder")}
                    <DropdownMenuShortcut>⇧⌘N</DropdownMenuShortcut>
                  </DropdownMenuItem>
                  <DropdownMenuSub>
                    <DropdownMenuSubTrigger>
                      <IconPlaceholder
                        lucide="FolderOpenIcon"
                        tabler="IconFolderOpen"
                        hugeicons="FolderOpenIcon"
                        phosphor="FolderOpenIcon"
                        remixicon="RiFolderOpenLine"
                      />
                      {t("visitor.openRecent")}
                    </DropdownMenuSubTrigger>

                    <DropdownMenuSubContent>
                      <DropdownMenuGroup>
                        <DropdownMenuLabel>{t("examples.dropdownMenu.recentProjects")}</DropdownMenuLabel>
                        <DropdownMenuItem>
                          <IconPlaceholder
                            lucide="FileCodeIcon"
                            tabler="IconFileCode"
                            hugeicons="CodeIcon"
                            phosphor="CodeIcon"
                            remixicon="RiCodeLine"
                          />
                          {t("examples.phrase.p028")}
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <IconPlaceholder
                            lucide="FileCodeIcon"
                            tabler="IconFileCode"
                            hugeicons="CodeIcon"
                            phosphor="CodeIcon"
                            remixicon="RiCodeLine"
                          />
                          {t("examples.phrase.p029")}
                        </DropdownMenuItem>
                        <DropdownMenuSub>
                          <DropdownMenuSubTrigger>
                            <IconPlaceholder
                              lucide="MoreHorizontalIcon"
                              tabler="IconDots"
                              hugeicons="MoreHorizontalCircle01Icon"
                              phosphor="DotsThreeOutlineIcon"
                              remixicon="RiMoreLine"
                            />
                            {t("visitor.moreProjects")}
                          </DropdownMenuSubTrigger>

                          <DropdownMenuSubContent>
                            <DropdownMenuItem>
                              <IconPlaceholder
                                lucide="FileCodeIcon"
                                tabler="IconFileCode"
                                hugeicons="CodeIcon"
                                phosphor="CodeIcon"
                                remixicon="RiCodeLine"
                              />
                              {t("examples.phrase.p030")}
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <IconPlaceholder
                                lucide="FileCodeIcon"
                                tabler="IconFileCode"
                                hugeicons="CodeIcon"
                                phosphor="CodeIcon"
                                remixicon="RiCodeLine"
                              />
                              {t("examples.phrase.p031")}
                            </DropdownMenuItem>
                          </DropdownMenuSubContent>
                        </DropdownMenuSub>
                      </DropdownMenuGroup>
                      <DropdownMenuSeparator />
                      <DropdownMenuGroup>
                        <DropdownMenuItem>
                          <IconPlaceholder
                            lucide="FolderSearchIcon"
                            tabler="IconFolderSearch"
                            hugeicons="SearchIcon"
                            phosphor="MagnifyingGlassIcon"
                            remixicon="RiSearchLine"
                          />
                          {t("visitor.browse")}
                        </DropdownMenuItem>
                      </DropdownMenuGroup>
                    </DropdownMenuSubContent>
                  </DropdownMenuSub>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>
                    <IconPlaceholder
                      lucide="SaveIcon"
                      tabler="IconDeviceFloppy"
                      hugeicons="FloppyDiskIcon"
                      phosphor="FloppyDiskIcon"
                      remixicon="RiSaveLine"
                    />
                    {t("examples.save")}
                    <DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <IconPlaceholder
                      lucide="DownloadIcon"
                      tabler="IconDownload"
                      hugeicons="DownloadIcon"
                      phosphor="DownloadIcon"
                      remixicon="RiDownloadLine"
                    />
                    {t("ui.sidebar.export")}
                    <DropdownMenuShortcut>⇧⌘E</DropdownMenuShortcut>
                  </DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuGroup
                  selectionMode="multiple"
                  selectedKeys={notifications}
                  onSelectionChange={setNotifications}
                >
                  <DropdownMenuLabel>{t("examples.view")}</DropdownMenuLabel>
                  <DropdownMenuItem id="sidebar">
                    <IconPlaceholder
                      lucide="EyeIcon"
                      tabler="IconEye"
                      hugeicons="EyeIcon"
                      phosphor="EyeIcon"
                      remixicon="RiEyeLine"
                    />
                    {t("visitor.showSidebar")}
                  </DropdownMenuItem>
                  <DropdownMenuItem id="status-bar">
                    <IconPlaceholder
                      lucide="LayoutIcon"
                      tabler="IconLayout"
                      hugeicons="LayoutIcon"
                      phosphor="LayoutIcon"
                      remixicon="RiLayoutLine"
                    />
                    {t("visitor.showStatusBar")}
                  </DropdownMenuItem>
                  <DropdownMenuSub>
                    <DropdownMenuSubTrigger>
                      <IconPlaceholder
                        lucide="PaletteIcon"
                        tabler="IconPalette"
                        hugeicons="PaintBoardIcon"
                        phosphor="PaletteIcon"
                        remixicon="RiPaletteLine"
                      />
                      {t("create.theme")}
                    </DropdownMenuSubTrigger>

                    <DropdownMenuSubContent>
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
                        <DropdownMenuLabel>{t("create.appearance")}</DropdownMenuLabel>
                        <DropdownMenuItem id="light">
                          <IconPlaceholder
                            lucide="SunIcon"
                            tabler="IconSun"
                            hugeicons="SunIcon"
                            phosphor="SunIcon"
                            remixicon="RiSunLine"
                          />
                          {t("examples.light")}
                        </DropdownMenuItem>
                        <DropdownMenuItem id="dark">
                          <IconPlaceholder
                            lucide="MoonIcon"
                            tabler="IconMoon"
                            hugeicons="MoonIcon"
                            phosphor="MoonIcon"
                            remixicon="RiMoonLine"
                          />
                          {t("examples.dark")}
                        </DropdownMenuItem>
                        <DropdownMenuItem id="system">
                          <IconPlaceholder
                            lucide="MonitorIcon"
                            tabler="IconDeviceDesktop"
                            hugeicons="ComputerIcon"
                            phosphor="MonitorIcon"
                            remixicon="RiComputerLine"
                          />
                          {t("examples.system")}
                        </DropdownMenuItem>
                      </DropdownMenuGroup>
                    </DropdownMenuSubContent>
                  </DropdownMenuSub>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  <DropdownMenuLabel>{t("examples.account")}</DropdownMenuLabel>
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
                  </DropdownMenuItem>
                  <DropdownMenuSub>
                    <DropdownMenuSubTrigger>
                      <IconPlaceholder
                        lucide="SettingsIcon"
                        tabler="IconSettings"
                        hugeicons="SettingsIcon"
                        phosphor="GearIcon"
                        remixicon="RiSettingsLine"
                      />
                      {t("examples.settings")}
                    </DropdownMenuSubTrigger>

                    <DropdownMenuSubContent>
                      <DropdownMenuGroup>
                        <DropdownMenuLabel>Preferences</DropdownMenuLabel>
                        <DropdownMenuItem>
                          <IconPlaceholder
                            lucide="KeyboardIcon"
                            tabler="IconKeyboard"
                            hugeicons="KeyboardIcon"
                            phosphor="KeyboardIcon"
                            remixicon="RiKeyboardLine"
                          />
                          {t("visitor.keyboardShortcuts")}
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <IconPlaceholder
                            lucide="LanguagesIcon"
                            tabler="IconLanguage"
                            hugeicons="LanguageCircleIcon"
                            phosphor="TranslateIcon"
                            remixicon="RiTranslate"
                          />
                          {t("visitor.language")}
                        </DropdownMenuItem>
                        <DropdownMenuSub>
                          <DropdownMenuSubTrigger>
                            <IconPlaceholder
                              lucide="BellIcon"
                              tabler="IconBell"
                              hugeicons="NotificationIcon"
                              phosphor="BellIcon"
                              remixicon="RiNotificationLine"
                            />
                            {t("examples.notifications")}
                          </DropdownMenuSubTrigger>

                          <DropdownMenuSubContent>
                            <DropdownMenuGroup
                              selectionMode="multiple"
                              selectedKeys={notifications}
                              onSelectionChange={setNotifications}
                            >
                              <DropdownMenuLabel>
                                {t("examples.dropdownMenu.notificationTypes")}
                              </DropdownMenuLabel>
                              <DropdownMenuItem id="push">
                                <IconPlaceholder
                                  lucide="BellIcon"
                                  tabler="IconBell"
                                  hugeicons="NotificationIcon"
                                  phosphor="BellIcon"
                                  remixicon="RiNotificationLine"
                                />
                                {t("visitor.pushNotifications2")}
                              </DropdownMenuItem>
                              <DropdownMenuItem id="email">
                                <IconPlaceholder
                                  lucide="MailIcon"
                                  tabler="IconMail"
                                  hugeicons="MailIcon"
                                  phosphor="EnvelopeIcon"
                                  remixicon="RiMailLine"
                                />
                                {t("ui.preferences.emailNotifications")}
                              </DropdownMenuItem>
                            </DropdownMenuGroup>
                          </DropdownMenuSubContent>
                        </DropdownMenuSub>
                      </DropdownMenuGroup>
                      <DropdownMenuSeparator />
                      <DropdownMenuGroup>
                        <DropdownMenuItem>
                          <IconPlaceholder
                            lucide="ShieldIcon"
                            tabler="IconShield"
                            hugeicons="ShieldIcon"
                            phosphor="ShieldIcon"
                            remixicon="RiShieldLine"
                          />
                          {t("visitor.privacySecurity")}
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
                    {t("examples.command.helpAndSupport")}
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <IconPlaceholder
                      lucide="FileTextIcon"
                      tabler="IconFileText"
                      hugeicons="File01Icon"
                      phosphor="FileTextIcon"
                      remixicon="RiFileTextLine"
                    />
                    {t("common.documentation")}
                  </DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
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
          </CardAction>
        </CardHeader>
        <CardContent>
          <form>
            <FieldGroup>
              <div className="grid grid-cols-2 gap-4">
                <Field>
                  <FieldLabel htmlFor="small-form-name">{t("examples.name")}</FieldLabel>
                  <Input
                    id="small-form-name"
                    placeholder={t("examples.inputGroup.enterYourName")}
                    required
                  />
                </Field>
                <Field>
                  <FieldLabel htmlFor="small-form-role">{t("examples.checkbox.role")}</FieldLabel>
                  <Select defaultValue={null}>
                    <SelectTrigger id="small-form-role">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        {roleItems.map((item) => (
                          <SelectItem key={item.value} id={item.value}>
                            {item.label}
                          </SelectItem>
                        ))}
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </Field>
              </div>
              <Field>
                <FieldLabel htmlFor="small-form-framework">
                  {t("examples.combobox.framework")}
                </FieldLabel>
                <Combobox allowsEmptyCollection>
                  <ComboboxInput
                    id="small-form-framework"
                    placeholder={t("examples.combobox.selectAFramework")}
                    required
                  />
                  <ComboboxContent>
                    <ComboboxList
                      renderEmptyState={() => (
                        <ComboboxEmpty>{t("examples.more.m049")}</ComboboxEmpty>
                      )}
                    >
                      {frameworks.map((item) => (
                        <ComboboxItem key={item} id={item}>
                          {item}
                        </ComboboxItem>
                      ))}
                    </ComboboxList>
                  </ComboboxContent>
                </Combobox>
              </Field>
              <Field>
                <FieldLabel htmlFor="small-form-comments">{t("visitor.comments")}</FieldLabel>
                <Textarea
                  id="small-form-comments"
                  placeholder={t("examples.field.addAnyAdditionalComments")}
                />
              </Field>
              <Field orientation="horizontal">
                <Button type="submit">{t("examples.submit")}</Button>
                <Button variant="outline" type="button">
                  {t("common.cancel")}
                </Button>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </Example>
  )
}
