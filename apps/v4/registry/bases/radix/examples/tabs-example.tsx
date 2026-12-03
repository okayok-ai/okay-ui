"use client"

import { useTranslations } from "@/lib/i18n/use-translations"

import {
  Example,
  ExampleWrapper,
} from "@/registry/bases/radix/components/example"
import { Button } from "@/registry/bases/radix/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/registry/bases/radix/ui/dropdown-menu"
import { Input } from "@/registry/bases/radix/ui/input"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/registry/bases/radix/ui/tabs"
import { IconPlaceholder } from "@/app/(create)/components/icon-placeholder"

export default function TabsExample() {
  return (
    <ExampleWrapper>
      <TabsBasic />
      <TabsLine />
      <TabsVariantsComparison />
      <TabsDisabled />
      <TabsWithIcons />
      <TabsIconOnly />
      <TabsMultiple />
      <TabsWithContent />
      <TabsLineWithContent />
      <TabsLineDisabled />
      <TabsWithDropdown />
      <TabsVertical />
      <TabsWithInputAndButton />
    </ExampleWrapper>
  )
}

function TabsBasic() {
  const { t } = useTranslations()
  return (
    <Example title={t("visitor.basic")}>
      <Tabs defaultValue="home">
        <TabsList>
          <TabsTrigger value="home">{t("nav.home")}</TabsTrigger>
          <TabsTrigger value="settings">{t("examples.settings")}</TabsTrigger>
        </TabsList>
      </Tabs>
    </Example>
  )
}

function TabsLine() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.section.s036")}>
      <Tabs defaultValue="overview">
        <TabsList variant="line">
          <TabsTrigger value="overview">{t("examples.overview")}</TabsTrigger>
          <TabsTrigger value="analytics">{t("examples.analytics")}</TabsTrigger>
          <TabsTrigger value="reports">{t("examples.reports")}</TabsTrigger>
        </TabsList>
      </Tabs>
    </Example>
  )
}

function TabsVariantsComparison() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.section.s037")}>
      <div className="flex gap-4">
        <Tabs defaultValue="overview">
          <TabsList>
            <TabsTrigger value="overview">{t("examples.overview")}</TabsTrigger>
            <TabsTrigger value="analytics">{t("examples.analytics")}</TabsTrigger>
          </TabsList>
        </Tabs>
        <Tabs defaultValue="overview">
          <TabsList variant="line">
            <TabsTrigger value="overview">{t("examples.overview")}</TabsTrigger>
            <TabsTrigger value="analytics">{t("examples.analytics")}</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>
    </Example>
  )
}

function TabsDisabled() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.disabled")}>
      <Tabs defaultValue="home">
        <TabsList>
          <TabsTrigger value="home">{t("nav.home")}</TabsTrigger>
          <TabsTrigger value="settings" disabled>
            {t("examples.disabled")}
          </TabsTrigger>
        </TabsList>
      </Tabs>
    </Example>
  )
}

function TabsWithIcons() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.section.s001")}>
      <Tabs defaultValue="preview">
        <TabsList>
          <TabsTrigger value="preview">
            <IconPlaceholder
              lucide="AppWindowIcon"
              tabler="IconAppWindow"
              hugeicons="CursorInWindowIcon"
              phosphor="AppWindowIcon"
              remixicon="RiWindowLine"
              data-icon="inline-start"
            />
            {t("common.preview")}
          </TabsTrigger>
          <TabsTrigger value="code">
            <IconPlaceholder
              lucide="CodeIcon"
              tabler="IconCode"
              hugeicons="CodeIcon"
              phosphor="CodeIcon"
              remixicon="RiCodeLine"
              data-icon="inline-start"
            />
            {t("common.code")}
          </TabsTrigger>
        </TabsList>
      </Tabs>
    </Example>
  )
}

function TabsIconOnly() {
  const { t } = useTranslations()

  return (
    <Example title={t("examples.section.s023")}>
      <Tabs defaultValue="home">
        <TabsList>
          <TabsTrigger value="home">
            <IconPlaceholder
              lucide="HomeIcon"
              tabler="IconHome"
              hugeicons="HomeIcon"
              phosphor="HouseIcon"
              remixicon="RiHomeLine"
            />
          </TabsTrigger>
          <TabsTrigger value="search">
            <IconPlaceholder
              lucide="SearchIcon"
              tabler="IconSearch"
              hugeicons="SearchIcon"
              phosphor="MagnifyingGlassIcon"
              remixicon="RiSearchLine"
            />
          </TabsTrigger>
          <TabsTrigger value="settings">
            <IconPlaceholder
              lucide="SettingsIcon"
              tabler="IconSettings"
              hugeicons="SettingsIcon"
              phosphor="GearIcon"
              remixicon="RiSettingsLine"
            />
          </TabsTrigger>
        </TabsList>
      </Tabs>
    </Example>
  )
}

function TabsMultiple() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.section.s007")}>
      <Tabs defaultValue="overview">
        <TabsList>
          <TabsTrigger value="overview">{t("examples.overview")}</TabsTrigger>
          <TabsTrigger value="analytics">{t("examples.analytics")}</TabsTrigger>
          <TabsTrigger value="reports">{t("examples.reports")}</TabsTrigger>
          <TabsTrigger value="settings">{t("examples.settings")}</TabsTrigger>
        </TabsList>
      </Tabs>
    </Example>
  )
}

function TabsWithContent() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.section.s038")}>
      <Tabs defaultValue="account">
        <TabsList>
          <TabsTrigger value="account">{t("examples.account")}</TabsTrigger>
          <TabsTrigger value="password">{t("examples.password")}</TabsTrigger>
          <TabsTrigger value="notifications">{t("examples.notifications")}</TabsTrigger>
        </TabsList>
        <div className="border style-vega:rounded-lg style-vega:p-6 style-nova:rounded-lg style-nova:p-4 style-lyra:rounded-none style-lyra:p-4 style-maia:rounded-xl style-maia:p-6 style-mira:rounded-md style-mira:p-4 style-luma:rounded-xl style-luma:p-6 style-sera:rounded-none style-sera:p-6 style-rhea:rounded-xl style-rhea:p-6">
          <TabsContent value="account">
            {t("examples.item.manageAccount")}
          </TabsContent>
          <TabsContent value="password">
            {t("examples.item.updatePassword")}
          </TabsContent>
          <TabsContent value="notifications">
            {t("examples.item.configureNotifications")}
          </TabsContent>
        </div>
      </Tabs>
    </Example>
  )
}

function TabsLineWithContent() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.section.s039")}>
      <Tabs defaultValue="account">
        <TabsList variant="line">
          <TabsTrigger value="account">{t("examples.account")}</TabsTrigger>
          <TabsTrigger value="password">{t("examples.password")}</TabsTrigger>
          <TabsTrigger value="notifications">{t("examples.notifications")}</TabsTrigger>
        </TabsList>
        <div className="border style-vega:rounded-lg style-vega:p-6 style-nova:rounded-lg style-nova:p-4 style-lyra:rounded-none style-lyra:p-4 style-maia:rounded-xl style-maia:p-6 style-mira:rounded-md style-mira:p-4 style-luma:rounded-xl style-luma:p-6 style-sera:rounded-none style-sera:p-6 style-rhea:rounded-xl style-rhea:p-6">
          <TabsContent value="account">
            {t("examples.item.manageAccount")}
          </TabsContent>
          <TabsContent value="password">
            {t("examples.item.updatePassword")}
          </TabsContent>
          <TabsContent value="notifications">
            {t("examples.item.configureNotifications")}
          </TabsContent>
        </div>
      </Tabs>
    </Example>
  )
}

function TabsLineDisabled() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.section.s040")}>
      <Tabs defaultValue="overview">
        <TabsList variant="line">
          <TabsTrigger value="overview">{t("examples.overview")}</TabsTrigger>
          <TabsTrigger value="analytics">{t("examples.analytics")}</TabsTrigger>
          <TabsTrigger value="reports" disabled>
            {t("examples.reports")}
          </TabsTrigger>
        </TabsList>
      </Tabs>
    </Example>
  )
}

function TabsWithDropdown() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.section.s013")}>
      <Tabs defaultValue="overview">
        <div className="flex items-center justify-between">
          <TabsList>
            <TabsTrigger value="overview">{t("examples.overview")}</TabsTrigger>
            <TabsTrigger value="analytics">{t("examples.analytics")}</TabsTrigger>
            <TabsTrigger value="reports">{t("examples.reports")}</TabsTrigger>
          </TabsList>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="size-8">
                <IconPlaceholder
                  lucide="MoreHorizontalIcon"
                  tabler="IconDots"
                  hugeicons="MoreHorizontalCircle01Icon"
                  phosphor="DotsThreeIcon"
                  remixicon="RiMoreLine"
                />
                <span className="sr-only">{t("examples.dropdownMenu.moreOptions")}</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>{t("examples.settings")}</DropdownMenuItem>
              <DropdownMenuItem>{t("ui.sidebar.export")}</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>{t("examples.archive")}</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <div className="border style-vega:rounded-lg style-vega:p-6 style-nova:rounded-lg style-nova:p-4 style-lyra:rounded-none style-lyra:p-4 style-maia:rounded-xl style-maia:p-6 style-mira:rounded-md style-mira:p-4 style-luma:rounded-xl style-luma:p-6 style-sera:rounded-none style-sera:p-6 style-rhea:rounded-xl style-rhea:p-6">
          <TabsContent value="overview">
            {t("examples.item.viewDashboard")}
          </TabsContent>
          <TabsContent value="analytics">
            {t("examples.item.detailedAnalytics")}
          </TabsContent>
          <TabsContent value="reports">
            {t("examples.item.customReports")}
          </TabsContent>
        </div>
      </Tabs>
    </Example>
  )
}

function TabsVertical() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.section.s005")}>
      <Tabs defaultValue="account" orientation="vertical">
        <TabsList>
          <TabsTrigger value="account">{t("examples.account")}</TabsTrigger>
          <TabsTrigger value="password">{t("examples.password")}</TabsTrigger>
          <TabsTrigger value="notifications">{t("examples.notifications")}</TabsTrigger>
        </TabsList>
        <div className="border style-vega:rounded-lg style-vega:p-6 style-nova:rounded-lg style-nova:p-4 style-lyra:rounded-none style-lyra:p-4 style-maia:rounded-xl style-maia:p-6 style-mira:rounded-md style-mira:p-4 style-luma:rounded-xl style-luma:p-6 style-sera:rounded-none style-sera:p-6 style-rhea:rounded-xl style-rhea:p-6">
          <TabsContent value="account">
            {t("examples.item.manageAccount")}
          </TabsContent>
          <TabsContent value="password">
            {t("examples.item.updatePassword")} Use a strong
            password with a mix of letters, numbers, and symbols.
          </TabsContent>
          <TabsContent value="notifications">
            {t("examples.item.configureNotifications")} Choose which
            types of notifications you want to receive and how you want to
            receive them.
          </TabsContent>
        </div>
      </Tabs>
    </Example>
  )
}

function TabsWithInputAndButton() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.heading.h029")} containerClassName="col-span-full">
      <Tabs defaultValue="overview" className="mx-auto w-full max-w-lg">
        <div className="flex items-center gap-4">
          <TabsList>
            <TabsTrigger value="overview">{t("examples.overview")}</TabsTrigger>
            <TabsTrigger value="analytics">{t("examples.analytics")}</TabsTrigger>
          </TabsList>
          <div className="ml-auto flex items-center gap-2">
            <Input placeholder={t("command.search")} className="w-44" />
            <Button>{t("visitor.action")}</Button>
          </div>
        </div>
        <div className="border style-vega:rounded-lg style-vega:p-6 style-nova:rounded-lg style-nova:p-4 style-lyra:rounded-none style-lyra:p-4 style-maia:rounded-xl style-maia:p-6 style-mira:rounded-md style-mira:p-4 style-luma:rounded-xl style-luma:p-6 style-sera:rounded-none style-sera:p-6 style-rhea:rounded-xl style-rhea:p-6">
          <TabsContent value="overview">
            {t("examples.item.viewDashboard")}
          </TabsContent>
          <TabsContent value="analytics">
            {t("examples.item.detailedAnalytics")}
          </TabsContent>
          <TabsContent value="reports">
            {t("examples.item.customReports")}
          </TabsContent>
        </div>
      </Tabs>
    </Example>
  )
}
