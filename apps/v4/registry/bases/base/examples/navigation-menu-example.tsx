"use client"

import { useTranslations } from "@/lib/i18n/use-translations"

import * as React from "react"
import Link from "next/link"

import {
  Example,
  ExampleWrapper,
} from "@/registry/bases/base/components/example"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/registry/bases/base/ui/navigation-menu"
import { IconPlaceholder } from "@/app/(create)/components/icon-placeholder"

const components: { titleKey: string; href: string; descriptionKey: string }[] = [
  {
    titleKey: "examples.navigationMenu.alertDialog",
    href: "/docs/primitives/alert-dialog",
    descriptionKey: "examples.navigationMenu.alertDialogDescription",
  },
  {
    titleKey: "examples.navigationMenu.hoverCard",
    href: "/docs/primitives/hover-card",
    descriptionKey: "examples.navigationMenu.hoverCardDescription",
  },
  {
    titleKey: "examples.navigationMenu.progress",
    href: "/docs/primitives/progress",
    descriptionKey: "examples.navigationMenu.progressDescription",
  },
  {
    titleKey: "examples.navigationMenu.scrollArea",
    href: "/docs/primitives/scroll-area",
    descriptionKey: "examples.navigationMenu.scrollAreaDescription",
  },
  {
    titleKey: "examples.navigationMenu.tabs",
    href: "/docs/primitives/tabs",
    descriptionKey: "examples.navigationMenu.tabsDescription",
  },
  {
    titleKey: "examples.navigationMenu.tooltip",
    href: "/docs/primitives/tooltip",
    descriptionKey: "examples.navigationMenu.tooltipDescription",
  },
]

export default function NavigationMenuExample() {
  return (
    <ExampleWrapper className="lg:grid-cols-1">
      <NavigationMenuBasic />
    </ExampleWrapper>
  )
}

function NavigationMenuBasic() {
  const { t } = useTranslations()
  return (
    <Example title={t("visitor.basic")}>
      <NavigationMenu>
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuTrigger>{t("examples.navigationMenu.gettingStarted")}</NavigationMenuTrigger>
            <NavigationMenuContent>
              <ul className="w-96">
                <ListItem href="/docs" title={t("nav.introduction")}>
                  {t("visitor.reUsableComponentsBuiltWithTailwind")}
                </ListItem>
                <ListItem href="/docs/installation" title={t("nav.installation")}>
                  {t("visitor.howToInstallDependenciesAndStructure")}
                </ListItem>
                <ListItem href="/docs/primitives/typography" title={t("examples.navigationMenu.typography")}>
                  {t("visitor.stylesForHeadingsParagraphsListsEtc")}
                </ListItem>
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuTrigger>{t("nav.components")}</NavigationMenuTrigger>
            <NavigationMenuContent>
              <ul className="grid w-[400px] gap-2 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                {components.map((component) => (
                  <ListItem
                    key={component.href}
                    title={t(component.titleKey)}
                    href={component.href}
                  >
                    {t(component.descriptionKey)}
                  </ListItem>
                ))}
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuTrigger>{t("examples.navigationMenu.withIcon")}</NavigationMenuTrigger>
            <NavigationMenuContent>
              <ul className="grid w-[200px]">
                <li>
                  <NavigationMenuLink
                    render={
                      <Link href="#" className="flex-row items-center gap-2" />
                    }
                  >
                    <IconPlaceholder
                      lucide="CircleAlertIcon"
                      tabler="IconExclamationCircle"
                      hugeicons="AlertCircleIcon"
                      phosphor="WarningCircleIcon"
                      remixicon="RiErrorWarningLine"
                    />
                    {t("ui.backlog")}
                  </NavigationMenuLink>
                  <NavigationMenuLink
                    render={
                      <Link href="#" className="flex-row items-center gap-2" />
                    }
                  >
                    <IconPlaceholder
                      lucide="CircleAlertIcon"
                      tabler="IconExclamationCircle"
                      hugeicons="AlertCircleIcon"
                      phosphor="WarningCircleIcon"
                      remixicon="RiErrorWarningLine"
                    />
                    {t("visitor.toDo")}
                  </NavigationMenuLink>
                  <NavigationMenuLink
                    render={
                      <Link href="#" className="flex-row items-center gap-2" />
                    }
                  >
                    <IconPlaceholder
                      lucide="CircleAlertIcon"
                      tabler="IconExclamationCircle"
                      hugeicons="AlertCircleIcon"
                      phosphor="WarningCircleIcon"
                      remixicon="RiErrorWarningLine"
                    />
                    {t("common.done")}
                  </NavigationMenuLink>
                </li>
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink
              render={<Link href="/docs" />}
              className={navigationMenuTriggerStyle()}
            >
              {t("common.documentation")}
            </NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    </Example>
  )
}

function ListItem({
  title,
  children,
  href,
  ...props
}: React.ComponentPropsWithoutRef<"li"> & { href: string }) {
  return (
    <li {...props}>
      <NavigationMenuLink render={<Link href={href} />}>
        <div className="flex flex-col gap-1 style-vega:text-sm style-nova:text-sm style-lyra:text-xs style-maia:text-sm style-mira:text-xs style-luma:text-sm">
          <div className="leading-none font-medium">{title}</div>
          <div className="line-clamp-2 text-muted-foreground">{children}</div>
        </div>
      </NavigationMenuLink>
    </li>
  )
}
