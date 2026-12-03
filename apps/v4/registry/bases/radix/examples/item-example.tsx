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
            This is a description that provides additional context.
          </ItemDescription>
        </ItemContent>
      </Item>
      <Item>
        <ItemContent>
          <ItemTitle>{t("examples.item.titleDescriptionButton")}</ItemTitle>
          <ItemDescription>
            This item includes a title, description, and action button.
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
            This item includes media, title, and description.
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
            Complete item with all components: media, title, description, and
            button.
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
            Item with multiple action buttons in the actions area.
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
            This is a description that provides additional context.
          </ItemDescription>
        </ItemContent>
      </Item>
      <Item variant="outline">
        <ItemContent>
          <ItemTitle>{t("examples.item.titleDescriptionButton")}</ItemTitle>
          <ItemDescription>
            This item includes a title, description, and action button.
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
            This item includes media, title, and description.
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
            Complete item with all components: media, title, description, and
            button.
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
            Item with multiple action buttons in the actions area.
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
    <Example title="Muted">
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
            This is a description that provides additional context.
          </ItemDescription>
        </ItemContent>
      </Item>
      <Item variant="muted">
        <ItemContent>
          <ItemTitle>{t("examples.item.titleDescriptionButton")}</ItemTitle>
          <ItemDescription>
            This item includes a title, description, and action button.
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
            This item includes media, title, and description.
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
            Complete item with all components: media, title, description, and
            button.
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
            Item with multiple action buttons in the actions area.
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
            This is a description that provides additional context.
          </ItemDescription>
        </ItemContent>
      </Item>
      <Item size="sm">
        <ItemContent>
          <ItemTitle>{t("examples.item.titleDescriptionButton")}</ItemTitle>
          <ItemDescription>
            This item includes a title, description, and action button.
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
            This item includes media, title, and description.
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
            Complete item with all components: media, title, description, and
            button.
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
            Item with multiple action buttons in the actions area.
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
    <Example title="Outline - Small">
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
            This is a description that provides additional context.
          </ItemDescription>
        </ItemContent>
      </Item>
      <Item variant="outline" size="sm">
        <ItemContent>
          <ItemTitle>{t("examples.item.titleDescriptionButton")}</ItemTitle>
          <ItemDescription>
            This item includes a title, description, and action button.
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
            This item includes media, title, and description.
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
            Complete item with all components: media, title, description, and
            button.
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
            Item with multiple action buttons in the actions area.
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
    <Example title="Muted - Small">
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
            This is a description that provides additional context.
          </ItemDescription>
        </ItemContent>
      </Item>
      <Item variant="muted" size="sm">
        <ItemContent>
          <ItemTitle>{t("examples.item.titleDescriptionButton")}</ItemTitle>
          <ItemDescription>
            This item includes a title, description, and action button.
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
            This item includes media, title, and description.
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
            Complete item with all components: media, title, description, and
            button.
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
            Item with multiple action buttons in the actions area.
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
    <Example title="Outline - Extra Small">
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
    <Example title="Muted - Extra Small">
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
                Clickable item with title and description.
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
                Complete link item with media, title, and description.
              </ItemDescription>
            </ItemContent>
          </a>
        </Item>
        <Item asChild>
          <a href="#">
            <ItemContent>
              <ItemTitle>{t("examples.item.withActionsLink")}</ItemTitle>
              <ItemDescription>
                Link item that also has action buttons.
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
    <Example title="Outline - asChild">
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
                Clickable item with title and description.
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
                Complete link item with media, title, and description.
              </ItemDescription>
            </ItemContent>
          </a>
        </Item>
        <Item variant="outline" asChild>
          <a href="#">
            <ItemContent>
              <ItemTitle>{t("examples.item.withActionsLink")}</ItemTitle>
              <ItemDescription>
                Link item that also has action buttons.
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
    <Example title="Muted - asChild">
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
                Clickable item with title and description.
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
                Complete link item with media, title, and description.
              </ItemDescription>
            </ItemContent>
          </a>
        </Item>
        <Item variant="muted" asChild>
          <a href="#">
            <ItemContent>
              <ItemTitle>{t("examples.item.withActionsLink")}</ItemTitle>
              <ItemDescription>
                Link item that also has action buttons.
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
    <Example title="ItemGroup">
      <ItemGroup>
        <Item>
          <ItemContent>
            <ItemTitle>{t("examples.shared.item1")}</ItemTitle>
            <ItemDescription>First item in the group.</ItemDescription>
          </ItemContent>
        </Item>
        <Item>
          <ItemContent>
            <ItemTitle>{t("examples.shared.item2")}</ItemTitle>
            <ItemDescription>Second item in the group.</ItemDescription>
          </ItemContent>
        </Item>
        <Item>
          <ItemContent>
            <ItemTitle>{t("examples.shared.item3")}</ItemTitle>
            <ItemDescription>Third item in the group.</ItemDescription>
          </ItemContent>
        </Item>
      </ItemGroup>
    </Example>
  )
}

function OutlineItemGroup() {
  const { t } = useTranslations()
  return (
    <Example title="Outline - ItemGroup">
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
    <Example title="Muted - ItemGroup">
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
    <Example title="ItemSeparator">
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
            <ItemDescription>View all incoming messages.</ItemDescription>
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
            <ItemDescription>View all sent messages.</ItemDescription>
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
            <ItemDescription>View all draft messages.</ItemDescription>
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
            <ItemDescription>View archived messages.</ItemDescription>
          </ItemContent>
        </Item>
      </ItemGroup>
    </Example>
  )
}

function ItemHeaderExamples() {
  const { t } = useTranslations()
  return (
    <Example title="ItemHeader">
      <Item>
        <ItemHeader>
          <span className="text-sm font-medium">Design System</span>
        </ItemHeader>
        <ItemContent>
          <ItemTitle>Component Library</ItemTitle>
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
          <ItemTitle>Campaign Analytics</ItemTitle>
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
  return (
    <Example title="ItemFooter">
      <Item>
        <ItemContent>
          <ItemTitle>Quarterly Report Q4 2024</ItemTitle>
          <ItemDescription>
            Financial overview including revenue, expenses, and growth metrics
            for the fourth quarter.
          </ItemDescription>
        </ItemContent>
        <ItemFooter>
          <span className="text-sm text-muted-foreground">
            Last updated 2 hours ago
          </span>
        </ItemFooter>
      </Item>
      <Item variant="outline">
        <ItemContent>
          <ItemTitle>User Research Findings</ItemTitle>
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
          <ItemTitle>Product Roadmap</ItemTitle>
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
    <Example title="ItemHeader + ItemFooter">
      <Item>
        <ItemHeader>
          <span className="text-sm font-medium">Team Project</span>
        </ItemHeader>
        <ItemContent>
          <ItemTitle>Website Redesign</ItemTitle>
          <ItemDescription>
            Complete overhaul of the company website with modern design
            principles and improved user experience.
          </ItemDescription>
        </ItemContent>
        <ItemFooter>
          <span className="text-sm text-muted-foreground">
            Updated 5 minutes ago
          </span>
        </ItemFooter>
      </Item>
      <Item variant="outline">
        <ItemHeader>
          <span className="text-sm font-medium">Client Work</span>
        </ItemHeader>
        <ItemContent>
          <ItemTitle>Mobile App Development</ItemTitle>
          <ItemDescription>
            Building a cross-platform mobile application for iOS and Android
            with React Native.
          </ItemDescription>
        </ItemContent>
        <ItemFooter>
          <span className="text-sm text-muted-foreground">
            Status: In Progress
          </span>
        </ItemFooter>
      </Item>
      <Item variant="muted">
        <ItemHeader>
          <span className="text-sm font-medium">{t("common.documentation")}</span>
        </ItemHeader>
        <ItemContent>
          <ItemTitle>API Integration Guide</ItemTitle>
          <ItemDescription>
            Step-by-step instructions for integrating third-party APIs with
            authentication and error handling.
          </ItemDescription>
        </ItemContent>
        <ItemFooter>
          <span className="text-sm text-muted-foreground">
            Category: Technical • 3 attachments
          </span>
        </ItemFooter>
      </Item>
    </Example>
  )
}

function ItemWithDrawer() {
  const { t } = useTranslations()
  return (
    <Example title="Item with Drawer">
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
    <Example title="Default - ItemMedia image">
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
            Overview of project settings and configuration.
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
            Complete file with image, title, description, and action button.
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
    <Example title="Outline - ItemMedia image">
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
            Overview of project settings and configuration.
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
            Complete file with image, title, description, and action button.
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
    <Example title="Outline - ItemMedia image - Small">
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
            Overview of project settings and configuration.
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
            Complete file with image, title, description, and action button.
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
    <Example title="Outline - ItemMedia image - Extra Small">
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
    <Example title="Muted - ItemMedia image">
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
            Overview of project settings and configuration.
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
            Complete file with image, title, description, and action button.
          </ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button size="sm">{t("examples.download")}</Button>
        </ItemActions>
      </Item>
    </Example>
  )
}
