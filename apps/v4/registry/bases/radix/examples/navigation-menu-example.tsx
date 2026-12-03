"use client"

import { useTranslations } from "@/lib/i18n/use-translations"

import * as React from "react"
import Link from "next/link"

import {
  Example,
  ExampleWrapper,
} from "@/registry/bases/radix/components/example"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/registry/bases/radix/ui/navigation-menu"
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
      <NavigationMenuWithViewport />
      <NavigationMenuWithoutViewport />
    </ExampleWrapper>
  )
}

function NavigationMenuWithViewport() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.heading.tail3")}>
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
              <ul className="grid w-[400px] gap-1 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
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
            <NavigationMenuLink
              asChild
              className={navigationMenuTriggerStyle()}
            >
              <Link href="/docs">{t("common.documentation")}</Link>
            </NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    </Example>
  )
}

function NavigationMenuWithoutViewport() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.heading.tail4")}>
      <NavigationMenu viewport={false}>
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuLink
              asChild
              className={navigationMenuTriggerStyle()}
            >
              <Link href="/docs">{t("common.documentation")}</Link>
            </NavigationMenuLink>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuTrigger>{t("visitor.list")}</NavigationMenuTrigger>
            <NavigationMenuContent>
              <ul className="w-72">
                <li>
                  <NavigationMenuLink asChild>
                    <Link href="#">
                      <div className="flex flex-col">
                        <div className="font-medium style-sera:font-heading style-sera:tracking-wide style-sera:uppercase">
                          {t("nav.components")}
                        </div>
                        <div className="text-muted-foreground style-sera:mt-0.5 style-sera:leading-relaxed">
                          {t("visitor.browseAllComponentsInTheLibrary")}
                        </div>
                      </div>
                    </Link>
                  </NavigationMenuLink>
                  <NavigationMenuLink asChild>
                    <Link href="#">
                      <div className="flex flex-col">
                        <div className="font-medium style-sera:font-heading style-sera:tracking-wide style-sera:uppercase">
                          {t("common.documentation")}
                        </div>
                        <div className="text-muted-foreground style-sera:mt-0.5 style-sera:leading-relaxed">
                          {t("visitor.learnHowToUseTheLibrary")}
                        </div>
                      </div>
                    </Link>
                  </NavigationMenuLink>
                  <NavigationMenuLink asChild>
                    <Link href="#">
                      <div className="flex flex-col">
                        <div className="font-medium style-sera:font-heading style-sera:tracking-wide style-sera:uppercase">
                          {t("examples.separator.blog")}
                        </div>
                        <div className="text-muted-foreground style-sera:mt-0.5 style-sera:leading-relaxed">
                          {t("visitor.readOurLatestBlogPosts")}
                        </div>
                      </div>
                    </Link>
                  </NavigationMenuLink>
                </li>
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuTrigger>{t("examples.navigationMenu.simpleList")}</NavigationMenuTrigger>
            <NavigationMenuContent>
              <ul>
                <li>
                  <NavigationMenuLink asChild>
                    <Link href="#">{t("nav.components")}</Link>
                  </NavigationMenuLink>
                  <NavigationMenuLink asChild>
                    <Link href="#">{t("common.documentation")}</Link>
                  </NavigationMenuLink>
                  <NavigationMenuLink asChild>
                    <Link href="#">{t("nav.blocks")}</Link>
                  </NavigationMenuLink>
                </li>
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuTrigger>{t("examples.navigationMenu.withIcon")}</NavigationMenuTrigger>
            <NavigationMenuContent>
              <ul className="grid w-[200px]">
                <li>
                  <NavigationMenuLink asChild>
                    <Link href="#" className="flex-row items-center gap-2">
                      <IconPlaceholder
                        lucide="CircleAlertIcon"
                        tabler="IconExclamationCircle"
                        hugeicons="AlertCircleIcon"
                        phosphor="WarningCircleIcon"
                        remixicon="RiErrorWarningLine"
                      />
                      {t("ui.backlog")}
                    </Link>
                  </NavigationMenuLink>
                  <NavigationMenuLink asChild>
                    <Link href="#" className="flex-row items-center gap-2">
                      <IconPlaceholder
                        lucide="CircleAlertIcon"
                        tabler="IconExclamationCircle"
                        hugeicons="AlertCircleIcon"
                        phosphor="WarningCircleIcon"
                        remixicon="RiErrorWarningLine"
                      />
                      {t("visitor.toDo")}
                    </Link>
                  </NavigationMenuLink>
                  <NavigationMenuLink asChild>
                    <Link href="#">
                      <IconPlaceholder
                        lucide="CircleAlertIcon"
                        tabler="IconExclamationCircle"
                        hugeicons="AlertCircleIcon"
                        phosphor="WarningCircleIcon"
                        remixicon="RiErrorWarningLine"
                      />
                      {t("common.done")}
                    </Link>
                  </NavigationMenuLink>
                </li>
              </ul>
            </NavigationMenuContent>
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
      <NavigationMenuLink asChild>
        <Link href={href}>
          <div className="flex flex-col gap-1 style-vega:text-sm style-nova:text-sm style-lyra:text-xs style-maia:text-sm style-mira:text-xs style-luma:text-sm">
            <div className="leading-none font-medium style-sera:font-heading style-sera:tracking-wide style-sera:uppercase">
              {title}
            </div>
            <div className="line-clamp-2 text-muted-foreground style-sera:mt-0.5 style-sera:leading-relaxed">
              {children}
            </div>
          </div>
        </Link>
      </NavigationMenuLink>
    </li>
  )
}
