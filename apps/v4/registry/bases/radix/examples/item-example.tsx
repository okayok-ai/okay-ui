"use client"

import { useTranslations } from "@/lib/i18n/use-translations"

import Image from "next/image"

import {
  Example,
  ExampleWrapper,
} from "@/registry/bases/radix/components/example"
import { Button } from "@/registry/bases/radix/ui/button"
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/registry/bases/radix/ui/drawer"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemFooter,
  ItemGroup,
  ItemHeader,
  ItemMedia,
  ItemSeparator,
  ItemTitle,
} from "@/registry/bases/radix/ui/item"
import { IconPlaceholder } from "@/app/(create)/components/icon-placeholder"

export default function ItemExample() {
  return (
    <ExampleWrapper>
      <DefaultVariantItems />
      <OutlineVariantItems />
      <MutedVariantItems />
      <DefaultVariantItemsSmall />
      <OutlineVariantItemsSmall />
      <MutedVariantItemsSmall />
      <DefaultVariantItemsExtraSmall />
      <OutlineVariantItemsExtraSmall />
      <MutedVariantItemsExtraSmall />
      <DefaultLinkItems />
      <OutlineLinkItems />
      <MutedLinkItems />
      <DefaultItemGroup />
      <OutlineItemGroup />
      <MutedItemGroup />
      <ItemSeparatorExample />
      <ItemHeaderExamples />
      <ItemFooterExamples />
      <ItemHeaderAndFooterExamples />
      <ItemWithDrawer />
      <DefaultVariantItemsWithImage />
      <OutlineVariantItemsWithImage />
      <OutlineVariantItemsWithImageSmall />
      <OutlineVariantItemsWithImageExtraSmall />
      <MutedVariantItemsWithImage />
    </ExampleWrapper>
  )
}

function DefaultVariantItems() {
  const { t } = useTranslations()
  return (
    <Example title={t("create.default")}>
      <Item>
        <ItemContent>
          <ItemTitle>{t("examples.item.titleOnly")}</ItemTitle>
        </ItemContent>
      </Item>
      <Item>
        <ItemContent>
          <ItemTitle>{t("examples.item.titleButton")}</ItemTitle>
        </ItemContent>
        <ItemActions>
          <Button variant="outline">{t("visitor.action")}</Button>
        </ItemActions>
      </Item>
      <Item>
        <ItemContent>
          <ItemTitle>{t("examples.item.titleDescription")}</ItemTitle>
          <ItemDescription>
            {t("examples.item.extraContext")}
          </ItemDescription>
        </ItemContent>
      </Item>
      <Item>
        <ItemContent>
          <ItemTitle>{t("examples.item.titleDescriptionButton")}</ItemTitle>
          <ItemDescription>
            {t("examples.item.includesTitleDescriptionButton")}
          </ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button variant="outline">{t("visitor.action")}</Button>
        </ItemActions>
      </Item>
      <Item>
        <ItemMedia variant="icon">
          <IconPlaceholder
            lucide="InboxIcon"
            tabler="IconArchive"
            hugeicons="Archive02Icon"
            phosphor="ArchiveIcon"
            remixicon="RiArchiveLine"
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>{t("examples.item.mediaTitle")}</ItemTitle>
        </ItemContent>
      </Item>
      <Item>
        <ItemMedia variant="icon">
          <IconPlaceholder
            lucide="InboxIcon"
            tabler="IconArchive"
            hugeicons="Archive02Icon"
            phosphor="ArchiveIcon"
            remixicon="RiArchiveLine"
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>{t("examples.item.mediaTitleButton")}</ItemTitle>
        </ItemContent>
        <ItemActions>
          <Button size="sm">{t("visitor.action")}</Button>
        </ItemActions>
      </Item>
      <Item>
        <ItemMedia variant="icon">
          <IconPlaceholder
            lucide="InboxIcon"
            tabler="IconArchive"
            hugeicons="Archive02Icon"
            phosphor="ArchiveIcon"
            remixicon="RiArchiveLine"
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>{t("examples.item.mediaTitleDescription")}</ItemTitle>
          <ItemDescription>
            {t("examples.item.includesMediaTitleDescription")}
          </ItemDescription>
        </ItemContent>
      </Item>
      <Item>
        <ItemMedia variant="icon">
          <IconPlaceholder
            lucide="InboxIcon"
            tabler="IconArchive"
            hugeicons="Archive02Icon"
            phosphor="ArchiveIcon"
            remixicon="RiArchiveLine"
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>{t("examples.item.mediaTitleDescriptionButton")}</ItemTitle>
          <ItemDescription>
            {t("examples.item.completeItem")}
          </ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button size="sm">{t("visitor.action")}</Button>
        </ItemActions>
      </Item>
      <Item>
        <ItemContent>
          <ItemTitle>{t("examples.item.multipleActions")}</ItemTitle>
          <ItemDescription>
            {t("examples.item.multipleActionButtons")}
          </ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button variant="outline" size="sm">
            {t("common.cancel")}
          </Button>
          <Button size="sm">{t("examples.confirm")}</Button>
        </ItemActions>
      </Item>
    </Example>
  )
}

function OutlineVariantItems() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.outline")}>
      <Item variant="outline">
        <ItemContent>
          <ItemTitle>{t("examples.item.titleOnly")}</ItemTitle>
        </ItemContent>
      </Item>
      <Item variant="outline">
        <ItemContent>
          <ItemTitle>{t("examples.item.titleButton")}</ItemTitle>
        </ItemContent>
        <ItemActions>
          <Button variant="outline">{t("visitor.action")}</Button>
        </ItemActions>
      </Item>
      <Item variant="outline">
        <ItemContent>
          <ItemTitle>{t("examples.item.titleDescription")}</ItemTitle>
          <ItemDescription>
            {t("examples.item.extraContext")}
          </ItemDescription>
        </ItemContent>
      </Item>
      <Item variant="outline">
        <ItemContent>
          <ItemTitle>{t("examples.item.titleDescriptionButton")}</ItemTitle>
          <ItemDescription>
            {t("examples.item.includesTitleDescriptionButton")}
          </ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button variant="outline">{t("visitor.action")}</Button>
        </ItemActions>
      </Item>
      <Item variant="outline">
        <ItemMedia variant="icon">
          <IconPlaceholder
            lucide="InboxIcon"
            tabler="IconArchive"
            hugeicons="Archive02Icon"
            phosphor="ArchiveIcon"
            remixicon="RiArchiveLine"
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>{t("examples.item.mediaTitle")}</ItemTitle>
        </ItemContent>
      </Item>
      <Item variant="outline">
        <ItemMedia variant="icon">
          <IconPlaceholder
            lucide="InboxIcon"
            tabler="IconArchive"
            hugeicons="Archive02Icon"
            phosphor="ArchiveIcon"
            remixicon="RiArchiveLine"
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>{t("examples.item.mediaTitleButton")}</ItemTitle>
        </ItemContent>
        <ItemActions>
          <Button size="sm">{t("visitor.action")}</Button>
        </ItemActions>
      </Item>
      <Item variant="outline">
        <ItemMedia variant="icon">
          <IconPlaceholder
            lucide="InboxIcon"
            tabler="IconArchive"
            hugeicons="Archive02Icon"
            phosphor="ArchiveIcon"
            remixicon="RiArchiveLine"
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>{t("examples.item.mediaTitleDescription")}</ItemTitle>
          <ItemDescription>
            {t("examples.item.includesMediaTitleDescription")}
          </ItemDescription>
        </ItemContent>
      </Item>
      <Item variant="outline">
        <ItemMedia variant="icon">
          <IconPlaceholder
            lucide="InboxIcon"
            tabler="IconArchive"
            hugeicons="Archive02Icon"
            phosphor="ArchiveIcon"
            remixicon="RiArchiveLine"
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>{t("examples.item.mediaTitleDescriptionButton")}</ItemTitle>
          <ItemDescription>
            {t("examples.item.completeItem")}
          </ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button size="sm">{t("visitor.action")}</Button>
        </ItemActions>
      </Item>
      <Item variant="outline">
        <ItemContent>
          <ItemTitle>{t("examples.item.multipleActions")}</ItemTitle>
          <ItemDescription>
            {t("examples.item.multipleActionButtons")}
          </ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button variant="outline" size="sm">
            {t("common.cancel")}
          </Button>
          <Button size="sm">{t("examples.confirm")}</Button>
        </ItemActions>
      </Item>
    </Example>
  )
}

function MutedVariantItems() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.heading.h039")}>
      <Item variant="muted">
        <ItemContent>
          <ItemTitle>{t("examples.item.titleOnly")}</ItemTitle>
        </ItemContent>
      </Item>
      <Item variant="muted">
        <ItemContent>
          <ItemTitle>{t("examples.item.titleButton")}</ItemTitle>
        </ItemContent>
        <ItemActions>
          <Button variant="outline">{t("visitor.action")}</Button>
        </ItemActions>
      </Item>
      <Item variant="muted">
        <ItemContent>
          <ItemTitle>{t("examples.item.titleDescription")}</ItemTitle>
          <ItemDescription>
            {t("examples.item.extraContext")}
          </ItemDescription>
        </ItemContent>
      </Item>
      <Item variant="muted">
        <ItemContent>
          <ItemTitle>{t("examples.item.titleDescriptionButton")}</ItemTitle>
          <ItemDescription>
            {t("examples.item.includesTitleDescriptionButton")}
          </ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button variant="outline">{t("visitor.action")}</Button>
        </ItemActions>
      </Item>
      <Item variant="muted">
        <ItemMedia variant="icon">
          <IconPlaceholder
            lucide="InboxIcon"
            tabler="IconArchive"
            hugeicons="Archive02Icon"
            phosphor="ArchiveIcon"
            remixicon="RiArchiveLine"
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>{t("examples.item.mediaTitle")}</ItemTitle>
        </ItemContent>
      </Item>
      <Item variant="muted">
        <ItemMedia variant="icon">
          <IconPlaceholder
            lucide="InboxIcon"
            tabler="IconArchive"
            hugeicons="Archive02Icon"
            phosphor="ArchiveIcon"
            remixicon="RiArchiveLine"
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>{t("examples.item.mediaTitleButton")}</ItemTitle>
        </ItemContent>
        <ItemActions>
          <Button size="sm">{t("visitor.action")}</Button>
        </ItemActions>
      </Item>
      <Item variant="muted">
        <ItemMedia variant="icon">
          <IconPlaceholder
            lucide="InboxIcon"
            tabler="IconArchive"
            hugeicons="Archive02Icon"
            phosphor="ArchiveIcon"
            remixicon="RiArchiveLine"
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>{t("examples.item.mediaTitleDescription")}</ItemTitle>
          <ItemDescription>
            {t("examples.item.includesMediaTitleDescription")}
          </ItemDescription>
        </ItemContent>
      </Item>
      <Item variant="muted">
        <ItemMedia variant="icon">
          <IconPlaceholder
            lucide="InboxIcon"
            tabler="IconArchive"
            hugeicons="Archive02Icon"
            phosphor="ArchiveIcon"
            remixicon="RiArchiveLine"
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>{t("examples.item.mediaTitleDescriptionButton")}</ItemTitle>
          <ItemDescription>
            {t("examples.item.completeItem")}
          </ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button size="sm">{t("visitor.action")}</Button>
        </ItemActions>
      </Item>
      <Item variant="muted">
        <ItemContent>
          <ItemTitle>{t("examples.item.multipleActions")}</ItemTitle>
          <ItemDescription>
            {t("examples.item.multipleActionButtons")}
          </ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button variant="outline" size="sm">
            {t("common.cancel")}
          </Button>
          <Button size="sm">{t("examples.confirm")}</Button>
        </ItemActions>
      </Item>
    </Example>
  )
}

function DefaultVariantItemsSmall() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.small")}>
      <Item size="sm">
        <ItemContent>
          <ItemTitle>{t("examples.item.titleOnly")}</ItemTitle>
        </ItemContent>
      </Item>
      <Item size="sm">
        <ItemContent>
          <ItemTitle>{t("examples.item.titleButton")}</ItemTitle>
        </ItemContent>
        <ItemActions>
          <Button variant="outline" size="sm">
            {t("visitor.action")}
          </Button>
        </ItemActions>
      </Item>
      <Item size="sm">
        <ItemContent>
          <ItemTitle>{t("examples.item.titleDescription")}</ItemTitle>
          <ItemDescription>
            {t("examples.item.extraContext")}
          </ItemDescription>
        </ItemContent>
      </Item>
      <Item size="sm">
        <ItemContent>
          <ItemTitle>{t("examples.item.titleDescriptionButton")}</ItemTitle>
          <ItemDescription>
            {t("examples.item.includesTitleDescriptionButton")}
          </ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button variant="outline" size="sm">
            {t("visitor.action")}
          </Button>
        </ItemActions>
      </Item>
      <Item size="sm">
        <ItemMedia variant="icon">
          <IconPlaceholder
            lucide="InboxIcon"
            tabler="IconArchive"
            hugeicons="Archive02Icon"
            phosphor="ArchiveIcon"
            remixicon="RiArchiveLine"
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>{t("examples.item.mediaTitle")}</ItemTitle>
        </ItemContent>
      </Item>
      <Item size="sm">
        <ItemMedia variant="icon">
          <IconPlaceholder
            lucide="InboxIcon"
            tabler="IconArchive"
            hugeicons="Archive02Icon"
            phosphor="ArchiveIcon"
            remixicon="RiArchiveLine"
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>{t("examples.item.mediaTitleButton")}</ItemTitle>
        </ItemContent>
        <ItemActions>
          <Button size="sm">{t("visitor.action")}</Button>
        </ItemActions>
      </Item>
      <Item size="sm">
        <ItemMedia variant="icon">
          <IconPlaceholder
            lucide="InboxIcon"
            tabler="IconArchive"
            hugeicons="Archive02Icon"
            phosphor="ArchiveIcon"
            remixicon="RiArchiveLine"
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>{t("examples.item.mediaTitleDescription")}</ItemTitle>
          <ItemDescription>
            {t("examples.item.includesMediaTitleDescription")}
          </ItemDescription>
        </ItemContent>
      </Item>
      <Item size="sm">
        <ItemMedia variant="icon">
          <IconPlaceholder
            lucide="InboxIcon"
            tabler="IconArchive"
            hugeicons="Archive02Icon"
            phosphor="ArchiveIcon"
            remixicon="RiArchiveLine"
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>{t("examples.item.mediaTitleDescriptionButton")}</ItemTitle>
          <ItemDescription>
            {t("examples.item.completeItem")}
          </ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button size="sm">{t("visitor.action")}</Button>
        </ItemActions>
      </Item>
      <Item size="sm">
        <ItemContent>
          <ItemTitle>{t("examples.item.multipleActions")}</ItemTitle>
          <ItemDescription>
            {t("examples.item.multipleActionButtons")}
          </ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button variant="outline" size="sm">
            {t("common.cancel")}
          </Button>
          <Button size="sm">{t("examples.confirm")}</Button>
        </ItemActions>
      </Item>
    </Example>
  )
}

function OutlineVariantItemsSmall() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.heading.h040")}>
      <Item variant="outline" size="sm">
        <ItemContent>
          <ItemTitle>{t("examples.item.titleOnly")}</ItemTitle>
        </ItemContent>
      </Item>
      <Item variant="outline" size="sm">
        <ItemContent>
          <ItemTitle>{t("examples.item.titleButton")}</ItemTitle>
        </ItemContent>
        <ItemActions>
          <Button variant="outline" size="sm">
            {t("visitor.action")}
          </Button>
        </ItemActions>
      </Item>
      <Item variant="outline" size="sm">
        <ItemContent>
          <ItemTitle>{t("examples.item.titleDescription")}</ItemTitle>
          <ItemDescription>
            {t("examples.item.extraContext")}
          </ItemDescription>
        </ItemContent>
      </Item>
      <Item variant="outline" size="sm">
        <ItemContent>
          <ItemTitle>{t("examples.item.titleDescriptionButton")}</ItemTitle>
          <ItemDescription>
            {t("examples.item.includesTitleDescriptionButton")}
          </ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button variant="outline" size="sm">
            {t("visitor.action")}
          </Button>
        </ItemActions>
      </Item>
      <Item variant="outline" size="sm">
        <ItemMedia variant="icon">
          <IconPlaceholder
            lucide="InboxIcon"
            tabler="IconArchive"
            hugeicons="Archive02Icon"
            phosphor="ArchiveIcon"
            remixicon="RiArchiveLine"
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>{t("examples.item.mediaTitle")}</ItemTitle>
        </ItemContent>
      </Item>
      <Item variant="outline" size="sm">
        <ItemMedia variant="icon">
          <IconPlaceholder
            lucide="InboxIcon"
            tabler="IconArchive"
            hugeicons="Archive02Icon"
            phosphor="ArchiveIcon"
            remixicon="RiArchiveLine"
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>{t("examples.item.mediaTitleButton")}</ItemTitle>
        </ItemContent>
        <ItemActions>
          <Button size="sm">{t("visitor.action")}</Button>
        </ItemActions>
      </Item>
      <Item variant="outline" size="sm">
        <ItemMedia variant="icon">
          <IconPlaceholder
            lucide="InboxIcon"
            tabler="IconArchive"
            hugeicons="Archive02Icon"
            phosphor="ArchiveIcon"
            remixicon="RiArchiveLine"
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>{t("examples.item.mediaTitleDescription")}</ItemTitle>
          <ItemDescription>
            {t("examples.item.includesMediaTitleDescription")}
          </ItemDescription>
        </ItemContent>
      </Item>
      <Item variant="outline" size="sm">
        <ItemMedia variant="icon">
          <IconPlaceholder
            lucide="InboxIcon"
            tabler="IconArchive"
            hugeicons="Archive02Icon"
            phosphor="ArchiveIcon"
            remixicon="RiArchiveLine"
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>{t("examples.item.mediaTitleDescriptionButton")}</ItemTitle>
          <ItemDescription>
            {t("examples.item.completeItem")}
          </ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button size="sm">{t("visitor.action")}</Button>
        </ItemActions>
      </Item>
      <Item variant="outline" size="sm">
        <ItemContent>
          <ItemTitle>{t("examples.item.multipleActions")}</ItemTitle>
          <ItemDescription>
            {t("examples.item.multipleActionButtons")}
          </ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button variant="outline" size="sm">
            {t("common.cancel")}
          </Button>
          <Button size="sm">{t("examples.confirm")}</Button>
        </ItemActions>
      </Item>
    </Example>
  )
}

function MutedVariantItemsSmall() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.heading.h041")}>
      <Item variant="muted" size="sm">
        <ItemContent>
          <ItemTitle>{t("examples.item.titleOnly")}</ItemTitle>
        </ItemContent>
      </Item>
      <Item variant="muted" size="sm">
        <ItemContent>
          <ItemTitle>{t("examples.item.titleButton")}</ItemTitle>
        </ItemContent>
        <ItemActions>
          <Button variant="outline" size="sm">
            {t("visitor.action")}
          </Button>
        </ItemActions>
      </Item>
      <Item variant="muted" size="sm">
        <ItemContent>
          <ItemTitle>{t("examples.item.titleDescription")}</ItemTitle>
          <ItemDescription>
            {t("examples.item.extraContext")}
          </ItemDescription>
        </ItemContent>
      </Item>
      <Item variant="muted" size="sm">
        <ItemContent>
          <ItemTitle>{t("examples.item.titleDescriptionButton")}</ItemTitle>
          <ItemDescription>
            {t("examples.item.includesTitleDescriptionButton")}
          </ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button variant="outline" size="sm">
            {t("visitor.action")}
          </Button>
        </ItemActions>
      </Item>
      <Item variant="muted" size="sm">
        <ItemMedia variant="icon">
          <IconPlaceholder
            lucide="InboxIcon"
            tabler="IconArchive"
            hugeicons="Archive02Icon"
            phosphor="ArchiveIcon"
            remixicon="RiArchiveLine"
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>{t("examples.item.mediaTitle")}</ItemTitle>
        </ItemContent>
      </Item>
      <Item variant="muted" size="sm">
        <ItemMedia variant="icon">
          <IconPlaceholder
            lucide="InboxIcon"
            tabler="IconArchive"
            hugeicons="Archive02Icon"
            phosphor="ArchiveIcon"
            remixicon="RiArchiveLine"
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>{t("examples.item.mediaTitleButton")}</ItemTitle>
        </ItemContent>
        <ItemActions>
          <Button size="sm">{t("visitor.action")}</Button>
        </ItemActions>
      </Item>
      <Item variant="muted" size="sm">
        <ItemMedia variant="icon">
          <IconPlaceholder
            lucide="InboxIcon"
            tabler="IconArchive"
            hugeicons="Archive02Icon"
            phosphor="ArchiveIcon"
            remixicon="RiArchiveLine"
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>{t("examples.item.mediaTitleDescription")}</ItemTitle>
          <ItemDescription>
            {t("examples.item.includesMediaTitleDescription")}
          </ItemDescription>
        </ItemContent>
      </Item>
      <Item variant="muted" size="sm">
        <ItemMedia variant="icon">
          <IconPlaceholder
            lucide="InboxIcon"
            tabler="IconArchive"
            hugeicons="Archive02Icon"
            phosphor="ArchiveIcon"
            remixicon="RiArchiveLine"
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>{t("examples.item.mediaTitleDescriptionButton")}</ItemTitle>
          <ItemDescription>
            {t("examples.item.completeItem")}
          </ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button size="sm">{t("visitor.action")}</Button>
        </ItemActions>
      </Item>
      <Item variant="muted" size="sm">
        <ItemContent>
          <ItemTitle>{t("examples.item.multipleActions")}</ItemTitle>
          <ItemDescription>
            {t("examples.item.multipleActionButtons")}
          </ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button variant="outline" size="sm">
            {t("common.cancel")}
          </Button>
          <Button size="sm">{t("examples.confirm")}</Button>
        </ItemActions>
      </Item>
    </Example>
  )
}

function DefaultVariantItemsExtraSmall() {
  const { t } = useTranslations()
  return (
    <Example title={t("visitor.extraSmall")}>
      <Item size="xs">
        <ItemContent>
          <ItemTitle>{t("examples.item.titleOnly")}</ItemTitle>
        </ItemContent>
      </Item>
      <Item size="xs">
        <ItemContent>
          <ItemTitle>{t("examples.item.titleButton")}</ItemTitle>
        </ItemContent>
        <ItemActions>
          <Button variant="outline" size="sm">
            {t("visitor.action")}
          </Button>
        </ItemActions>
      </Item>
      <Item size="xs">
        <ItemContent>
          <ItemTitle>{t("examples.item.titleDescription")}</ItemTitle>
        </ItemContent>
      </Item>
      <Item size="xs">
        <ItemContent>
          <ItemTitle>{t("examples.item.titleDescriptionButton")}</ItemTitle>
        </ItemContent>
        <ItemActions>
          <Button variant="outline" size="sm">
            {t("visitor.action")}
          </Button>
        </ItemActions>
      </Item>
      <Item size="xs">
        <ItemMedia variant="icon">
          <IconPlaceholder
            lucide="InboxIcon"
            tabler="IconArchive"
            hugeicons="Archive02Icon"
            phosphor="ArchiveIcon"
            remixicon="RiArchiveLine"
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>{t("examples.item.mediaTitle")}</ItemTitle>
        </ItemContent>
      </Item>
      <Item size="xs">
        <ItemMedia variant="icon">
          <IconPlaceholder
            lucide="InboxIcon"
            tabler="IconArchive"
            hugeicons="Archive02Icon"
            phosphor="ArchiveIcon"
            remixicon="RiArchiveLine"
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>{t("examples.item.mediaTitleButton")}</ItemTitle>
        </ItemContent>
        <ItemActions>
          <Button size="sm">{t("visitor.action")}</Button>
        </ItemActions>
      </Item>
      <Item size="xs">
        <ItemMedia variant="icon">
          <IconPlaceholder
            lucide="InboxIcon"
            tabler="IconArchive"
            hugeicons="Archive02Icon"
            phosphor="ArchiveIcon"
            remixicon="RiArchiveLine"
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>{t("examples.item.mediaTitleDescription")}</ItemTitle>
        </ItemContent>
      </Item>
      <Item size="xs">
        <ItemMedia variant="icon">
          <IconPlaceholder
            lucide="InboxIcon"
            tabler="IconArchive"
            hugeicons="Archive02Icon"
            phosphor="ArchiveIcon"
            remixicon="RiArchiveLine"
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>{t("examples.item.mediaTitleDescriptionButton")}</ItemTitle>
        </ItemContent>
        <ItemActions>
          <Button size="sm">{t("visitor.action")}</Button>
        </ItemActions>
      </Item>
      <Item size="xs">
        <ItemContent>
          <ItemTitle>{t("examples.item.multipleActions")}</ItemTitle>
        </ItemContent>
        <ItemActions>
          <Button variant="outline" size="sm">
            {t("common.cancel")}
          </Button>
          <Button size="sm">{t("examples.confirm")}</Button>
        </ItemActions>
      </Item>
    </Example>
  )
}

function OutlineVariantItemsExtraSmall() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.heading.h042")}>
      <Item variant="outline" size="xs">
        <ItemContent>
          <ItemTitle>{t("examples.item.titleOnly")}</ItemTitle>
        </ItemContent>
      </Item>
      <Item variant="outline" size="xs">
        <ItemContent>
          <ItemTitle>{t("examples.item.titleButton")}</ItemTitle>
        </ItemContent>
        <ItemActions>
          <Button variant="outline" size="sm">
            {t("visitor.action")}
          </Button>
        </ItemActions>
      </Item>
      <Item variant="outline" size="xs">
        <ItemContent>
          <ItemTitle>{t("examples.item.titleDescription")}</ItemTitle>
        </ItemContent>
      </Item>
      <Item variant="outline" size="xs">
        <ItemContent>
          <ItemTitle>{t("examples.item.titleDescriptionButton")}</ItemTitle>
        </ItemContent>
        <ItemActions>
          <Button variant="outline" size="sm">
            {t("visitor.action")}
          </Button>
        </ItemActions>
      </Item>
      <Item variant="outline" size="xs">
        <ItemMedia variant="icon">
          <IconPlaceholder
            lucide="InboxIcon"
            tabler="IconArchive"
            hugeicons="Archive02Icon"
            phosphor="ArchiveIcon"
            remixicon="RiArchiveLine"
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>{t("examples.item.mediaTitle")}</ItemTitle>
        </ItemContent>
      </Item>
      <Item variant="outline" size="xs">
        <ItemMedia variant="icon">
          <IconPlaceholder
            lucide="InboxIcon"
            tabler="IconArchive"
            hugeicons="Archive02Icon"
            phosphor="ArchiveIcon"
            remixicon="RiArchiveLine"
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>{t("examples.item.mediaTitleButton")}</ItemTitle>
        </ItemContent>
        <ItemActions>
          <Button size="sm">{t("visitor.action")}</Button>
        </ItemActions>
      </Item>
      <Item variant="outline" size="xs">
        <ItemMedia variant="icon">
          <IconPlaceholder
            lucide="InboxIcon"
            tabler="IconArchive"
            hugeicons="Archive02Icon"
            phosphor="ArchiveIcon"
            remixicon="RiArchiveLine"
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>{t("examples.item.mediaTitleDescription")}</ItemTitle>
        </ItemContent>
      </Item>
      <Item variant="outline" size="xs">
        <ItemMedia variant="icon">
          <IconPlaceholder
            lucide="InboxIcon"
            tabler="IconArchive"
            hugeicons="Archive02Icon"
            phosphor="ArchiveIcon"
            remixicon="RiArchiveLine"
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>{t("examples.item.mediaTitleDescriptionButton")}</ItemTitle>
        </ItemContent>
        <ItemActions>
          <Button size="sm">{t("visitor.action")}</Button>
        </ItemActions>
      </Item>
      <Item variant="outline" size="xs">
        <ItemContent>
          <ItemTitle>{t("examples.item.multipleActions")}</ItemTitle>
        </ItemContent>
        <ItemActions>
          <Button variant="outline" size="sm">
            {t("common.cancel")}
          </Button>
          <Button size="sm">{t("examples.confirm")}</Button>
        </ItemActions>
      </Item>
    </Example>
  )
}

function MutedVariantItemsExtraSmall() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.heading.h043")}>
      <Item variant="muted" size="xs">
        <ItemContent>
          <ItemTitle>{t("examples.item.titleOnly")}</ItemTitle>
        </ItemContent>
      </Item>
      <Item variant="muted" size="xs">
        <ItemContent>
          <ItemTitle>{t("examples.item.titleButton")}</ItemTitle>
        </ItemContent>
        <ItemActions>
          <Button variant="outline" size="sm">
            {t("visitor.action")}
          </Button>
        </ItemActions>
      </Item>
      <Item variant="muted" size="xs">
        <ItemContent>
          <ItemTitle>{t("examples.item.titleDescription")}</ItemTitle>
        </ItemContent>
      </Item>
      <Item variant="muted" size="xs">
        <ItemContent>
          <ItemTitle>{t("examples.item.titleDescriptionButton")}</ItemTitle>
        </ItemContent>
        <ItemActions>
          <Button variant="outline" size="sm">
            {t("visitor.action")}
          </Button>
        </ItemActions>
      </Item>
      <Item variant="muted" size="xs">
        <ItemMedia variant="icon">
          <IconPlaceholder
            lucide="InboxIcon"
            tabler="IconArchive"
            hugeicons="Archive02Icon"
            phosphor="ArchiveIcon"
            remixicon="RiArchiveLine"
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>{t("examples.item.mediaTitle")}</ItemTitle>
        </ItemContent>
      </Item>
      <Item variant="muted" size="xs">
        <ItemMedia variant="icon">
          <IconPlaceholder
            lucide="InboxIcon"
            tabler="IconArchive"
            hugeicons="Archive02Icon"
            phosphor="ArchiveIcon"
            remixicon="RiArchiveLine"
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>{t("examples.item.mediaTitleButton")}</ItemTitle>
        </ItemContent>
        <ItemActions>
          <Button size="sm">{t("visitor.action")}</Button>
        </ItemActions>
      </Item>
      <Item variant="muted" size="xs">
        <ItemMedia variant="icon">
          <IconPlaceholder
            lucide="InboxIcon"
            tabler="IconArchive"
            hugeicons="Archive02Icon"
            phosphor="ArchiveIcon"
            remixicon="RiArchiveLine"
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>{t("examples.item.mediaTitleDescription")}</ItemTitle>
        </ItemContent>
      </Item>
      <Item variant="muted" size="xs">
        <ItemMedia variant="icon">
          <IconPlaceholder
            lucide="InboxIcon"
            tabler="IconArchive"
            hugeicons="Archive02Icon"
            phosphor="ArchiveIcon"
            remixicon="RiArchiveLine"
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>{t("examples.item.mediaTitleDescriptionButton")}</ItemTitle>
        </ItemContent>
        <ItemActions>
          <Button size="sm">{t("visitor.action")}</Button>
        </ItemActions>
      </Item>
      <Item variant="muted" size="xs">
        <ItemContent>
          <ItemTitle>{t("examples.item.multipleActions")}</ItemTitle>
        </ItemContent>
        <ItemActions>
          <Button variant="outline" size="sm">
            {t("common.cancel")}
          </Button>
          <Button size="sm">{t("examples.confirm")}</Button>
        </ItemActions>
      </Item>
    </Example>
  )
}

function DefaultLinkItems() {
  const { t } = useTranslations()
  return (
    <Example title="asChild">
      <ItemGroup>
        <Item asChild>
          <a href="#">
            <ItemContent>
              <ItemTitle>{t("examples.item.titleOnlyLink")}</ItemTitle>
            </ItemContent>
          </a>
        </Item>
        <Item asChild>
          <a href="#">
            <ItemContent>
              <ItemTitle>{t("examples.item.titleDescriptionLink")}</ItemTitle>
              <ItemDescription>
                {t("examples.item.clickableItem")}
              </ItemDescription>
            </ItemContent>
          </a>
        </Item>
        <Item asChild>
          <a href="#">
            <ItemMedia variant="icon">
              <IconPlaceholder
                lucide="InboxIcon"
                tabler="IconArchive"
                hugeicons="Archive02Icon"
                phosphor="TrayIcon"
                remixicon="RiInboxLine"
              />
            </ItemMedia>
            <ItemContent>
              <ItemTitle>{t("examples.item.mediaTitleLink")}</ItemTitle>
            </ItemContent>
          </a>
        </Item>
        <Item asChild>
          <a href="#">
            <ItemMedia variant="icon">
              <IconPlaceholder
                lucide="InboxIcon"
                tabler="IconArchive"
                hugeicons="Archive02Icon"
                phosphor="TrayIcon"
                remixicon="RiInboxLine"
              />
            </ItemMedia>
            <ItemContent>
              <ItemTitle>{t("examples.item.mediaTitleDescriptionLink")}</ItemTitle>
              <ItemDescription>
                {t("examples.item.completeLink")}
              </ItemDescription>
            </ItemContent>
          </a>
        </Item>
        <Item asChild>
          <a href="#">
            <ItemContent>
              <ItemTitle>{t("examples.item.withActionsLink")}</ItemTitle>
              <ItemDescription>
                {t("examples.item.linkWithActions")}
              </ItemDescription>
            </ItemContent>
            <ItemActions>
              <Button variant="outline" size="sm">
                {t("create.share")}
              </Button>
            </ItemActions>
          </a>
        </Item>
      </ItemGroup>
    </Example>
  )
}

function OutlineLinkItems() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.heading.h197")}>
      <ItemGroup>
        <Item variant="outline" asChild>
          <a href="#">
            <ItemContent>
              <ItemTitle>{t("examples.item.titleOnlyLink")}</ItemTitle>
            </ItemContent>
          </a>
        </Item>
        <Item variant="outline" asChild>
          <a href="#">
            <ItemContent>
              <ItemTitle>{t("examples.item.titleDescriptionLink")}</ItemTitle>
              <ItemDescription>
                {t("examples.item.clickableItem")}
              </ItemDescription>
            </ItemContent>
          </a>
        </Item>
        <Item variant="outline" asChild>
          <a href="#">
            <ItemMedia variant="icon">
              <IconPlaceholder
                lucide="InboxIcon"
                tabler="IconArchive"
                hugeicons="Archive02Icon"
                phosphor="TrayIcon"
                remixicon="RiInboxLine"
              />
            </ItemMedia>
            <ItemContent>
              <ItemTitle>{t("examples.item.mediaTitleLink")}</ItemTitle>
            </ItemContent>
          </a>
        </Item>
        <Item variant="outline" asChild>
          <a href="#">
            <ItemMedia variant="icon">
              <IconPlaceholder
                lucide="InboxIcon"
                tabler="IconArchive"
                hugeicons="Archive02Icon"
                phosphor="TrayIcon"
                remixicon="RiInboxLine"
              />
            </ItemMedia>
            <ItemContent>
              <ItemTitle>{t("examples.item.mediaTitleDescriptionLink")}</ItemTitle>
              <ItemDescription>
                {t("examples.item.completeLink")}
              </ItemDescription>
            </ItemContent>
          </a>
        </Item>
        <Item variant="outline" asChild>
          <a href="#">
            <ItemContent>
              <ItemTitle>{t("examples.item.withActionsLink")}</ItemTitle>
              <ItemDescription>
                {t("examples.item.linkWithActions")}
              </ItemDescription>
            </ItemContent>
            <ItemActions>
              <Button variant="outline" size="sm">
                {t("create.share")}
              </Button>
            </ItemActions>
          </a>
        </Item>
      </ItemGroup>
    </Example>
  )
}

function MutedLinkItems() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.heading.h044")}>
      <ItemGroup>
        <Item variant="muted" asChild>
          <a href="#">
            <ItemContent>
              <ItemTitle>{t("examples.item.titleOnlyLink")}</ItemTitle>
            </ItemContent>
          </a>
        </Item>
        <Item variant="muted" asChild>
          <a href="#">
            <ItemContent>
              <ItemTitle>{t("examples.item.titleDescriptionLink")}</ItemTitle>
              <ItemDescription>
                {t("examples.item.clickableItem")}
              </ItemDescription>
            </ItemContent>
          </a>
        </Item>
        <Item variant="muted" asChild>
          <a href="#">
            <ItemMedia variant="icon">
              <IconPlaceholder
                lucide="InboxIcon"
                tabler="IconArchive"
                hugeicons="Archive02Icon"
                phosphor="TrayIcon"
                remixicon="RiInboxLine"
              />
            </ItemMedia>
            <ItemContent>
              <ItemTitle>{t("examples.item.mediaTitleLink")}</ItemTitle>
            </ItemContent>
          </a>
        </Item>
        <Item variant="muted" asChild>
          <a href="#">
            <ItemMedia variant="icon">
              <IconPlaceholder
                lucide="InboxIcon"
                tabler="IconArchive"
                hugeicons="Archive02Icon"
                phosphor="TrayIcon"
                remixicon="RiInboxLine"
              />
            </ItemMedia>
            <ItemContent>
              <ItemTitle>{t("examples.item.mediaTitleDescriptionLink")}</ItemTitle>
              <ItemDescription>
                {t("examples.item.completeLink")}
              </ItemDescription>
            </ItemContent>
          </a>
        </Item>
        <Item variant="muted" asChild>
          <a href="#">
            <ItemContent>
              <ItemTitle>{t("examples.item.withActionsLink")}</ItemTitle>
              <ItemDescription>
                {t("examples.item.linkWithActions")}
              </ItemDescription>
            </ItemContent>
            <ItemActions>
              <Button variant="outline" size="sm">
                {t("create.share")}
              </Button>
            </ItemActions>
          </a>
        </Item>
      </ItemGroup>
    </Example>
  )
}

function DefaultItemGroup() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.heading.h045")}>
      <ItemGroup>
        <Item>
          <ItemContent>
            <ItemTitle>{t("examples.shared.item1")}</ItemTitle>
            <ItemDescription>{t("examples.more.m027")}</ItemDescription>
          </ItemContent>
        </Item>
        <Item>
          <ItemContent>
            <ItemTitle>{t("examples.shared.item2")}</ItemTitle>
            <ItemDescription>{t("examples.more.m028")}</ItemDescription>
          </ItemContent>
        </Item>
        <Item>
          <ItemContent>
            <ItemTitle>{t("examples.shared.item3")}</ItemTitle>
            <ItemDescription>{t("examples.more.m029")}</ItemDescription>
          </ItemContent>
        </Item>
      </ItemGroup>
    </Example>
  )
}

function OutlineItemGroup() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.heading.h046")}>
      <ItemGroup>
        <Item variant="outline">
          <ItemMedia variant="icon">
            <IconPlaceholder
              lucide="InboxIcon"
              tabler="IconArchive"
              hugeicons="Archive02Icon"
              phosphor="TrayIcon"
              remixicon="RiInboxLine"
            />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>{t("examples.shared.item1")}</ItemTitle>
            <ItemDescription>{t("examples.outlineItemGroup.firstItemWithIcon")}</ItemDescription>
          </ItemContent>
        </Item>
        <Item variant="outline">
          <ItemMedia variant="icon">
            <IconPlaceholder
              lucide="InboxIcon"
              tabler="IconArchive"
              hugeicons="Archive02Icon"
              phosphor="TrayIcon"
              remixicon="RiInboxLine"
            />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>{t("examples.shared.item2")}</ItemTitle>
            <ItemDescription>{t("examples.outlineItemGroup.secondItemWithIcon")}</ItemDescription>
          </ItemContent>
        </Item>
        <Item variant="outline">
          <ItemMedia variant="icon">
            <IconPlaceholder
              lucide="InboxIcon"
              tabler="IconArchive"
              hugeicons="Archive02Icon"
              phosphor="TrayIcon"
              remixicon="RiInboxLine"
            />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>{t("examples.shared.item3")}</ItemTitle>
            <ItemDescription>{t("examples.outlineItemGroup.thirdItemWithIcon")}</ItemDescription>
          </ItemContent>
        </Item>
      </ItemGroup>
    </Example>
  )
}

function MutedItemGroup() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.heading.h047")}>
      <ItemGroup>
        <Item variant="muted">
          <ItemContent>
            <ItemTitle>{t("examples.shared.item1")}</ItemTitle>
            <ItemDescription>{t("examples.mutedItemGroup.firstItemMutedGroup")}</ItemDescription>
          </ItemContent>
          <ItemActions>
            <Button variant="outline" size="sm">
              {t("visitor.action")}
            </Button>
          </ItemActions>
        </Item>
        <Item variant="muted">
          <ItemContent>
            <ItemTitle>{t("examples.shared.item2")}</ItemTitle>
            <ItemDescription>{t("examples.mutedItemGroup.secondItemMutedGroup")}</ItemDescription>
          </ItemContent>
          <ItemActions>
            <Button variant="outline" size="sm">
              {t("visitor.action")}
            </Button>
          </ItemActions>
        </Item>
        <Item variant="muted">
          <ItemContent>
            <ItemTitle>{t("examples.shared.item3")}</ItemTitle>
            <ItemDescription>{t("examples.mutedItemGroup.thirdItemMutedGroup")}</ItemDescription>
          </ItemContent>
          <ItemActions>
            <Button variant="outline" size="sm">
              {t("visitor.action")}
            </Button>
          </ItemActions>
        </Item>
      </ItemGroup>
    </Example>
  )
}

function ItemSeparatorExample() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.heading.h048")}>
      <ItemGroup>
        <Item variant="outline">
          <ItemMedia variant="icon">
            <IconPlaceholder
              lucide="InboxIcon"
              tabler="IconArchive"
              hugeicons="Archive02Icon"
              phosphor="TrayIcon"
              remixicon="RiInboxLine"
            />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>{t("examples.command.inbox")}</ItemTitle>
            <ItemDescription>{t("examples.more.m030")}</ItemDescription>
          </ItemContent>
        </Item>
        <ItemSeparator />
        <Item variant="outline">
          <ItemMedia variant="icon">
            <IconPlaceholder
              lucide="InboxIcon"
              tabler="IconArchive"
              hugeicons="Archive02Icon"
              phosphor="TrayIcon"
              remixicon="RiInboxLine"
            />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>{t("ui.sidebar.sent")}</ItemTitle>
            <ItemDescription>{t("examples.more.m031")}</ItemDescription>
          </ItemContent>
        </Item>
        <ItemSeparator />
        <Item variant="outline">
          <ItemMedia variant="icon">
            <IconPlaceholder
              lucide="InboxIcon"
              tabler="IconArchive"
              hugeicons="Archive02Icon"
              phosphor="TrayIcon"
              remixicon="RiInboxLine"
            />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>{t("ui.sidebar.drafts")}</ItemTitle>
            <ItemDescription>{t("examples.more.m032")}</ItemDescription>
          </ItemContent>
        </Item>
        <ItemSeparator />
        <Item variant="outline">
          <ItemMedia variant="icon">
            <IconPlaceholder
              lucide="InboxIcon"
              tabler="IconArchive"
              hugeicons="Archive02Icon"
              phosphor="TrayIcon"
              remixicon="RiInboxLine"
            />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>{t("examples.archive")}</ItemTitle>
            <ItemDescription>{t("examples.more.m033")}</ItemDescription>
          </ItemContent>
        </Item>
      </ItemGroup>
    </Example>
  )
}

function ItemHeaderExamples() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.heading.h049")}>
      <Item>
        <ItemHeader>
          <span className="text-sm font-medium">{t("examples.more.m034")}</span>
        </ItemHeader>
        <ItemContent>
          <ItemTitle>{t("examples.more.m035")}</ItemTitle>
          <ItemDescription>
            A comprehensive collection of reusable UI components for building
            consistent interfaces.
          </ItemDescription>
        </ItemContent>
      </Item>
      <Item variant="outline">
        <ItemHeader>
          <span className="text-sm font-medium">{t("examples.field.marketing")}</span>
        </ItemHeader>
        <ItemContent>
          <ItemTitle>{t("examples.more.m036")}</ItemTitle>
          <ItemDescription>
            Track performance metrics and engagement rates across all marketing
            channels.
          </ItemDescription>
        </ItemContent>
      </Item>
      <Item variant="muted">
        <ItemHeader>
          <span className="text-sm font-medium">{t("examples.field.engineering")}</span>
        </ItemHeader>
        <ItemContent>
          <ItemTitle>{t("ui.apiDocumentation")}</ItemTitle>
          <ItemDescription>
            Complete reference guide for all available endpoints and
            authentication methods.
          </ItemDescription>
        </ItemContent>
      </Item>
    </Example>
  )
}

function ItemFooterExamples() {
  const { t } = useTranslations()

  return (
    <Example title={t("examples.heading.h050")}>
      <Item>
        <ItemContent>
          <ItemTitle>{t("examples.more.m037")}</ItemTitle>
          <ItemDescription>
            Financial overview including revenue, expenses, and growth metrics
            for the fourth quarter.
          </ItemDescription>
        </ItemContent>
        <ItemFooter>
          <span className="text-sm text-muted-foreground">
            {t("examples.phrase.p023")}
          </span>
        </ItemFooter>
      </Item>
      <Item variant="outline">
        <ItemContent>
          <ItemTitle>{t("examples.more.m038")}</ItemTitle>
          <ItemDescription>
            Insights from interviews and surveys conducted with 50+ users across
            different demographics.
          </ItemDescription>
        </ItemContent>
        <ItemFooter>
          <span className="text-sm text-muted-foreground">
            Created by Sarah Chen
          </span>
        </ItemFooter>
      </Item>
      <Item variant="muted">
        <ItemContent>
          <ItemTitle>{t("examples.more.m039")}</ItemTitle>
          <ItemDescription>
            Planned features and improvements scheduled for the next three
            months.
          </ItemDescription>
        </ItemContent>
        <ItemFooter>
          <span className="text-sm text-muted-foreground">12 comments</span>
        </ItemFooter>
      </Item>
    </Example>
  )
}

function ItemHeaderAndFooterExamples() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.heading.h051")}>
      <Item>
        <ItemHeader>
          <span className="text-sm font-medium">{t("examples.more.m040")}</span>
        </ItemHeader>
        <ItemContent>
          <ItemTitle>{t("examples.more.m041")}</ItemTitle>
          <ItemDescription>
            Complete overhaul of the company website with modern design
            principles and improved user experience.
          </ItemDescription>
        </ItemContent>
        <ItemFooter>
          <span className="text-sm text-muted-foreground">
            {t("examples.phrase.p024")}
          </span>
        </ItemFooter>
      </Item>
      <Item variant="outline">
        <ItemHeader>
          <span className="text-sm font-medium">{t("examples.more.m042")}</span>
        </ItemHeader>
        <ItemContent>
          <ItemTitle>{t("examples.more.m043")}</ItemTitle>
          <ItemDescription>
            Building a cross-platform mobile application for iOS and Android
            with React Native.
          </ItemDescription>
        </ItemContent>
        <ItemFooter>
          <span className="text-sm text-muted-foreground">
            {t("examples.phrase.p025")}
          </span>
        </ItemFooter>
      </Item>
      <Item variant="muted">
        <ItemHeader>
          <span className="text-sm font-medium">{t("common.documentation")}</span>
        </ItemHeader>
        <ItemContent>
          <ItemTitle>{t("examples.more.m044")}</ItemTitle>
          <ItemDescription>
            Step-by-step instructions for integrating third-party APIs with
            authentication and error handling.
          </ItemDescription>
        </ItemContent>
        <ItemFooter>
          <span className="text-sm text-muted-foreground">
            {t("examples.phrase.p026")}
          </span>
        </ItemFooter>
      </Item>
    </Example>
  )
}

function ItemWithDrawer() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.heading.tail5")}>
      <Drawer>
        <Item asChild variant="outline">
          <DrawerTrigger>
            <ItemMedia variant="icon">
              <IconPlaceholder
                lucide="FileSearchIcon"
                tabler="IconFileSearch"
                hugeicons="FileSearchIcon"
                phosphor="FileSearchIcon"
                remixicon="RiFileSearchLine"
              />
            </ItemMedia>
            <ItemContent>
              <ItemTitle>{t("examples.exploredFiles")}</ItemTitle>
              <ItemDescription>
                Review the files that were searched for this answer.
              </ItemDescription>
            </ItemContent>
          </DrawerTrigger>
        </Item>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>Explored files</DrawerTitle>
            <DrawerDescription>
              Files opened while generating the response.
            </DrawerDescription>
          </DrawerHeader>
          <div className="grid gap-3 p-4">
            {[
              "app/chat/page.tsx",
              "components/message.tsx",
              "lib/ai.ts",
              "app/api/chat/route.ts",
            ].map((file) => (
              <Item key={file} variant="muted" size="sm">
                <ItemMedia variant="icon">
                  <IconPlaceholder
                    lucide="FileIcon"
                    tabler="IconFile"
                    hugeicons="File01Icon"
                    phosphor="FileIcon"
                    remixicon="RiFileLine"
                  />
                </ItemMedia>
                <ItemContent>
                  <ItemTitle>{file}</ItemTitle>
                </ItemContent>
              </Item>
            ))}
          </div>
        </DrawerContent>
      </Drawer>
    </Example>
  )
}

function DefaultVariantItemsWithImage() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.heading.h052")}>
      <Item>
        <ItemMedia variant="image">
          <Image
            src="https://avatar.vercel.sh/Project"
            alt="Project"
            width={40}
            height={40}
            className="object-cover grayscale"
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>{t("examples.item.projectDashboard")}</ItemTitle>
          <ItemDescription>
            {t("examples.item.projectSettings")}
          </ItemDescription>
        </ItemContent>
      </Item>
      <Item>
        <ItemMedia variant="image">
          <Image
            src="https://avatar.vercel.sh/Document"
            alt="Document"
            width={40}
            height={40}
            className="object-cover grayscale"
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>{t("ui.preview.document")}</ItemTitle>
          <ItemDescription>{t("examples.item.documentWithMetadata")}</ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button variant="outline" size="sm">
            {t("examples.view")}
          </Button>
        </ItemActions>
      </Item>
      <Item>
        <ItemMedia variant="image">
          <Image
            src="https://avatar.vercel.sh/File"
            alt="File"
            width={40}
            height={40}
            className="object-cover grayscale"
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>{t("examples.item.fileAttachment")}</ItemTitle>
          <ItemDescription>
            {t("examples.item.completeFile")}
          </ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button size="sm">{t("examples.download")}</Button>
        </ItemActions>
      </Item>
    </Example>
  )
}

function OutlineVariantItemsWithImage() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.heading.h053")}>
      <Item variant="outline">
        <ItemMedia variant="image">
          <Image
            src="https://avatar.vercel.sh/Project"
            alt="Project"
            width={40}
            height={40}
            className="object-cover grayscale"
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>{t("examples.item.projectDashboard")}</ItemTitle>
          <ItemDescription>
            {t("examples.item.projectSettings")}
          </ItemDescription>
        </ItemContent>
      </Item>
      <Item variant="outline">
        <ItemMedia variant="image">
          <Image
            src="https://avatar.vercel.sh/Document"
            alt="Document"
            width={40}
            height={40}
            className="object-cover grayscale"
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>{t("ui.preview.document")}</ItemTitle>
          <ItemDescription>{t("examples.item.documentWithMetadata")}</ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button variant="outline" size="sm">
            {t("examples.view")}
          </Button>
        </ItemActions>
      </Item>
      <Item variant="outline">
        <ItemMedia variant="image">
          <Image
            src="https://avatar.vercel.sh/File"
            alt="File"
            width={40}
            height={40}
            className="object-cover grayscale"
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>{t("examples.item.fileAttachment")}</ItemTitle>
          <ItemDescription>
            {t("examples.item.completeFile")}
          </ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button size="sm">{t("examples.download")}</Button>
        </ItemActions>
      </Item>
    </Example>
  )
}

function OutlineVariantItemsWithImageSmall() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.heading.h054")}>
      <Item variant="outline" size="sm">
        <ItemMedia variant="image">
          <Image
            src="https://avatar.vercel.sh/Project"
            alt="Project"
            width={40}
            height={40}
            className="object-cover grayscale"
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>{t("examples.item.projectDashboard")}</ItemTitle>
          <ItemDescription>
            {t("examples.item.projectSettings")}
          </ItemDescription>
        </ItemContent>
      </Item>
      <Item variant="outline" size="sm">
        <ItemMedia variant="image">
          <Image
            src="https://avatar.vercel.sh/Document"
            alt="Document"
            width={40}
            height={40}
            className="object-cover grayscale"
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>{t("ui.preview.document")}</ItemTitle>
          <ItemDescription>{t("examples.item.documentWithMetadata")}</ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button variant="outline" size="sm">
            {t("examples.view")}
          </Button>
        </ItemActions>
      </Item>
      <Item variant="outline" size="sm">
        <ItemMedia variant="image">
          <Image
            src="https://avatar.vercel.sh/File"
            alt="File"
            width={40}
            height={40}
            className="object-cover grayscale"
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>{t("examples.item.fileAttachment")}</ItemTitle>
          <ItemDescription>
            {t("examples.item.completeFile")}
          </ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button size="sm">{t("examples.download")}</Button>
        </ItemActions>
      </Item>
    </Example>
  )
}

function OutlineVariantItemsWithImageExtraSmall() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.heading.h055")}>
      <Item variant="outline" size="xs">
        <ItemMedia variant="image">
          <Image
            src="https://avatar.vercel.sh/Project"
            alt="Project"
            width={40}
            height={40}
            className="object-cover grayscale"
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>{t("examples.item.projectDashboard")}</ItemTitle>
        </ItemContent>
      </Item>
      <Item variant="outline" size="xs">
        <ItemMedia variant="image">
          <Image
            src="https://avatar.vercel.sh/Document"
            alt="Document"
            width={40}
            height={40}
            className="object-cover grayscale"
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>{t("ui.preview.document")}</ItemTitle>
        </ItemContent>
        <ItemActions>
          <Button variant="outline" size="sm">
            {t("examples.view")}
          </Button>
        </ItemActions>
      </Item>
      <Item variant="outline" size="xs">
        <ItemMedia variant="image">
          <Image
            src="https://avatar.vercel.sh/File"
            alt="File"
            width={40}
            height={40}
            className="object-cover grayscale"
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>{t("examples.item.fileAttachment")}</ItemTitle>
        </ItemContent>
        <ItemActions>
          <Button size="sm">{t("examples.download")}</Button>
        </ItemActions>
      </Item>
    </Example>
  )
}

function MutedVariantItemsWithImage() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.heading.h056")}>
      <Item variant="muted">
        <ItemMedia variant="image">
          <Image
            src="https://avatar.vercel.sh/Project"
            alt="Project"
            width={40}
            height={40}
            className="object-cover grayscale"
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>{t("examples.item.projectDashboard")}</ItemTitle>
          <ItemDescription>
            {t("examples.item.projectSettings")}
          </ItemDescription>
        </ItemContent>
      </Item>
      <Item variant="muted">
        <ItemMedia variant="image">
          <Image
            src="https://avatar.vercel.sh/Document"
            alt="Document"
            width={40}
            height={40}
            className="object-cover grayscale"
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>{t("ui.preview.document")}</ItemTitle>
          <ItemDescription>{t("examples.item.documentWithMetadata")}</ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button variant="outline" size="sm">
            {t("examples.view")}
          </Button>
        </ItemActions>
      </Item>
      <Item variant="muted">
        <ItemMedia variant="image">
          <Image
            src="https://avatar.vercel.sh/File"
            alt="File"
            width={40}
            height={40}
            className="object-cover grayscale"
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>{t("examples.item.fileAttachment")}</ItemTitle>
          <ItemDescription>
            {t("examples.item.completeFile")}
          </ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button size="sm">{t("examples.download")}</Button>
        </ItemActions>
      </Item>
    </Example>
  )
}
