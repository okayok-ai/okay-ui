"use client"

import { useTranslations } from "@/lib/i18n/use-translations"

import * as React from "react"

import {
  Example,
  ExampleWrapper,
} from "@/registry/bases/aria/components/example"
import {
  Field,
  FieldDescription,
  FieldLabel,
} from "@/registry/bases/aria/ui/field"
import { Input } from "@/registry/bases/aria/ui/input"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/registry/bases/aria/ui/select"
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@/registry/bases/aria/ui/toggle-group"
import { IconPlaceholder } from "@/app/(create)/components/icon-placeholder"

export default function ToggleGroupExample() {
  return (
    <ExampleWrapper>
      <ToggleGroupBasic />
      <ToggleGroupOutline />
      <ToggleGroupOutlineWithIcons />
      <ToggleGroupSizes />
      <ToggleGroupSpacing />
      <ToggleGroupWithIcons />
      <ToggleGroupFilter />
      <ToggleGroupDateRange />
      <ToggleGroupSort />
      <ToggleGroupWithInputAndSelect />
      <ToggleGroupVertical />
      <ToggleGroupVerticalOutline />
      <ToggleGroupVerticalOutlineWithIcons />
      <ToggleGroupVerticalWithSpacing />
      <ToggleGroupFontWeightSelector />
    </ExampleWrapper>
  )
}

function ToggleGroupBasic() {
  const { t } = useTranslations()
  return (
    <Example title={t("visitor.basic")}>
      <ToggleGroup selectionMode="multiple" spacing={1}>
        <ToggleGroupItem id="bold" aria-label={t("examples.toggle.bold")}>
          <IconPlaceholder
            lucide="BoldIcon"
            tabler="IconBold"
            hugeicons="TextBoldIcon"
            phosphor="TextBIcon"
            remixicon="RiBold"
          />
        </ToggleGroupItem>
        <ToggleGroupItem id="italic" aria-label={t("examples.toggle.italic")}>
          <IconPlaceholder
            lucide="ItalicIcon"
            tabler="IconItalic"
            hugeicons="TextItalicIcon"
            phosphor="TextItalicIcon"
            remixicon="RiItalic"
          />
        </ToggleGroupItem>
        <ToggleGroupItem id="underline" aria-label={t("examples.toggleGroup.toggleUnderline")}>
          <IconPlaceholder
            lucide="UnderlineIcon"
            tabler="IconUnderline"
            hugeicons="TextUnderlineIcon"
            phosphor="TextUnderlineIcon"
            remixicon="RiUnderline"
          />
        </ToggleGroupItem>
      </ToggleGroup>
    </Example>
  )
}

function ToggleGroupOutline() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.outline")}>
      <ToggleGroup variant="outline" defaultSelectedKeys={["all"]}>
        <ToggleGroupItem id="all" aria-label={t("examples.toggleGroup.toggleAll")}>
          {t("visitor.all")}
        </ToggleGroupItem>
        <ToggleGroupItem id="missed" aria-label={t("examples.toggleGroup.toggleMissed")}>
          {t("visitor.missed")}
        </ToggleGroupItem>
      </ToggleGroup>
    </Example>
  )
}

function ToggleGroupOutlineWithIcons() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.heading.h011")}>
      <ToggleGroup variant="outline" selectionMode="multiple" size="sm">
        <ToggleGroupItem id="bold" aria-label={t("examples.toggle.bold")}>
          <IconPlaceholder
            lucide="BoldIcon"
            tabler="IconBold"
            hugeicons="TextBoldIcon"
            phosphor="TextBIcon"
            remixicon="RiBold"
          />
        </ToggleGroupItem>
        <ToggleGroupItem id="italic" aria-label={t("examples.toggle.italic")}>
          <IconPlaceholder
            lucide="ItalicIcon"
            tabler="IconItalic"
            hugeicons="TextItalicIcon"
            phosphor="TextItalicIcon"
            remixicon="RiItalic"
          />
        </ToggleGroupItem>
        <ToggleGroupItem id="underline" aria-label={t("examples.toggleGroup.toggleUnderline")}>
          <IconPlaceholder
            lucide="UnderlineIcon"
            tabler="IconUnderline"
            hugeicons="TextUnderlineIcon"
            phosphor="TextUnderlineIcon"
            remixicon="RiUnderline"
          />
        </ToggleGroupItem>
      </ToggleGroup>
    </Example>
  )
}

function ToggleGroupSizes() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.section.s002")}>
      <div className="flex flex-col gap-4">
        <ToggleGroup size="sm" defaultSelectedKeys={["top"]} variant="outline">
          <ToggleGroupItem id="top" aria-label={t("examples.toggleGroup.toggleTop")}>
            {t("examples.dropdownMenu.top")}
          </ToggleGroupItem>
          <ToggleGroupItem id="bottom" aria-label={t("examples.toggleGroup.toggleBottom")}>
            {t("examples.dropdownMenu.bottom")}
          </ToggleGroupItem>
          <ToggleGroupItem id="left" aria-label={t("examples.toggleGroup.toggleLeft")}>
            {t("visitor.left")}
          </ToggleGroupItem>
          <ToggleGroupItem id="right" aria-label={t("examples.toggleGroup.toggleRight")}>
            {t("examples.dropdownMenu.right")}
          </ToggleGroupItem>
        </ToggleGroup>
        <ToggleGroup defaultSelectedKeys={["top"]} variant="outline">
          <ToggleGroupItem id="top" aria-label={t("examples.toggleGroup.toggleTop")}>
            {t("examples.dropdownMenu.top")}
          </ToggleGroupItem>
          <ToggleGroupItem id="bottom" aria-label={t("examples.toggleGroup.toggleBottom")}>
            {t("examples.dropdownMenu.bottom")}
          </ToggleGroupItem>
          <ToggleGroupItem id="left" aria-label={t("examples.toggleGroup.toggleLeft")}>
            {t("visitor.left")}
          </ToggleGroupItem>
          <ToggleGroupItem id="right" aria-label={t("examples.toggleGroup.toggleRight")}>
            {t("examples.dropdownMenu.right")}
          </ToggleGroupItem>
        </ToggleGroup>
      </div>
    </Example>
  )
}

function ToggleGroupSpacing() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.heading.h012")}>
      <ToggleGroup size="sm" defaultSelectedKeys={["top"]} spacing={2}>
        <ToggleGroupItem id="top" aria-label={t("examples.toggleGroup.toggleTop")}>
          {t("examples.dropdownMenu.top")}
        </ToggleGroupItem>
        <ToggleGroupItem id="bottom" aria-label={t("examples.toggleGroup.toggleBottom")}>
          {t("examples.dropdownMenu.bottom")}
        </ToggleGroupItem>
        <ToggleGroupItem id="left" aria-label={t("examples.toggleGroup.toggleLeft")}>
          {t("visitor.left")}
        </ToggleGroupItem>
        <ToggleGroupItem id="right" aria-label={t("examples.toggleGroup.toggleRight")}>
          {t("examples.dropdownMenu.right")}
        </ToggleGroupItem>
      </ToggleGroup>
    </Example>
  )
}

function ToggleGroupWithIcons() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.section.s001")}>
      <ToggleGroup
        selectionMode="multiple"
        variant="outline"
        spacing={2}
        size="sm"
      >
        <ToggleGroupItem
          id="star"
          aria-label={t("examples.aria.a046")}
          className="data-selected:bg-transparent data-selected:*:[svg]:fill-foreground data-selected:*:[svg]:stroke-foreground"
        >
          <IconPlaceholder
            lucide="StarIcon"
            tabler="IconStar"
            hugeicons="StarIcon"
            phosphor="StarIcon"
            remixicon="RiStarLine"
          />
          {t("visitor.star")}
        </ToggleGroupItem>
        <ToggleGroupItem
          id="heart"
          aria-label={t("examples.aria.a039")}
          className="data-selected:bg-transparent data-selected:*:[svg]:fill-foreground data-selected:*:[svg]:stroke-foreground"
        >
          <IconPlaceholder
            lucide="HeartIcon"
            tabler="IconHeart"
            hugeicons="FavouriteIcon"
            phosphor="HeartIcon"
            remixicon="RiHeartLine"
          />
          {t("visitor.heart")}
        </ToggleGroupItem>
        <ToggleGroupItem
          id="bookmark"
          aria-label={t("examples.toggle.bookmark")}
          className="data-selected:bg-transparent data-selected:*:[svg]:fill-foreground data-selected:*:[svg]:stroke-foreground"
        >
          <IconPlaceholder
            lucide="BookmarkIcon"
            tabler="IconBookmark"
            hugeicons="BookmarkIcon"
            phosphor="BookmarkIcon"
            remixicon="RiBookmarkLine"
          />
          {t("visitor.bookmark")}
        </ToggleGroupItem>
      </ToggleGroup>
    </Example>
  )
}

function ToggleGroupFilter() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.filter")}>
      <ToggleGroup defaultSelectedKeys={["all"]} variant="outline" size="sm">
        <ToggleGroupItem id="all" aria-label={t("visitor.all")}>
          {t("visitor.all")}
        </ToggleGroupItem>
        <ToggleGroupItem id="active" aria-label={t("examples.aria.a005")}>
          {t("examples.status.active")}
        </ToggleGroupItem>
        <ToggleGroupItem id="completed" aria-label={t("examples.aria.a006")}>
          {t("examples.status.completed")}
        </ToggleGroupItem>
        <ToggleGroupItem id="archived" aria-label={t("ui.archived")}>
          {t("ui.archived")}
        </ToggleGroupItem>
      </ToggleGroup>
    </Example>
  )
}

function ToggleGroupDateRange() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.heading.h013")}>
      <ToggleGroup
        defaultSelectedKeys={["today"]}
        variant="outline"
        size="sm"
        spacing={2}
      >
        <ToggleGroupItem id="today" aria-label={t("examples.marker.today")}>
          {t("examples.marker.today")}
        </ToggleGroupItem>
        <ToggleGroupItem id="week" aria-label={t("examples.phrase.p008")}>
          {t("examples.phrase.p008")}
        </ToggleGroupItem>
        <ToggleGroupItem id="month" aria-label={t("examples.phrase.p009")}>
          {t("examples.phrase.p009")}
        </ToggleGroupItem>
        <ToggleGroupItem id="year" aria-label={t("examples.phrase.p010")}>
          {t("examples.phrase.p010")}
        </ToggleGroupItem>
      </ToggleGroup>
    </Example>
  )
}

function ToggleGroupSort() {
  const { t } = useTranslations()

  return (
    <Example title={t("examples.heading.h014")}>
      <ToggleGroup defaultSelectedKeys={["newest"]} variant="outline" size="sm">
        <ToggleGroupItem id="newest" aria-label={t("examples.aria.a017")}>
          <IconPlaceholder
            lucide="ArrowDownIcon"
            tabler="IconArrowDown"
            hugeicons="ArrowDownIcon"
            phosphor="ArrowDownIcon"
            remixicon="RiArrowDownLine"
          />
          {t("examples.sort.newest")}
        </ToggleGroupItem>
        <ToggleGroupItem id="oldest" aria-label={t("examples.aria.a018")}>
          <IconPlaceholder
            lucide="ArrowUpIcon"
            tabler="IconArrowUp"
            hugeicons="ArrowUpIcon"
            phosphor="ArrowUpIcon"
            remixicon="RiArrowUpLine"
          />
          {t("examples.sort.oldest")}
        </ToggleGroupItem>
        <ToggleGroupItem id="popular" aria-label={t("examples.aria.a021")}>
          <IconPlaceholder
            lucide="TrendingUpIcon"
            tabler="IconTrendingUp"
            hugeicons="TradeUpIcon"
            phosphor="TrendUpIcon"
            remixicon="RiLineChartLine"
          />
          {t("examples.sort.popular")}
        </ToggleGroupItem>
      </ToggleGroup>
    </Example>
  )
}

function ToggleGroupWithInputAndSelect() {
  const { t } = useTranslations()
  const items = [
    { label: t("visitor.all"), value: "all" },
    { label: t("examples.filter.active"), value: "active" },
    { label: t("examples.filter.archived"), value: "archived" },
  ]
  return (
    <Example title={t("examples.heading.h015")}>
      <div className="flex items-center gap-2">
        <Input type="search" placeholder={t("command.search")} className="flex-1" />
        <Select defaultValue={items[0].value}>
          <SelectTrigger className="w-32">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {items.map((item) => (
                <SelectItem key={item.value} id={item.value}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
        <ToggleGroup defaultSelectedKeys={["grid"]} variant="outline">
          <ToggleGroupItem id="grid" aria-label={t("examples.aria.a012")}>
            {t("examples.layout.grid")}
          </ToggleGroupItem>
          <ToggleGroupItem id="list" aria-label={t("examples.aria.a016")}>
            {t("visitor.list")}
          </ToggleGroupItem>
        </ToggleGroup>
      </div>
    </Example>
  )
}

function ToggleGroupVertical() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.section.s005")}>
      <ToggleGroup selectionMode="multiple" orientation="vertical" spacing={1}>
        <ToggleGroupItem id="bold" aria-label={t("examples.toggle.bold")}>
          <IconPlaceholder
            lucide="BoldIcon"
            tabler="IconBold"
            hugeicons="TextBoldIcon"
            phosphor="TextBIcon"
            remixicon="RiBold"
          />
        </ToggleGroupItem>
        <ToggleGroupItem id="italic" aria-label={t("examples.toggle.italic")}>
          <IconPlaceholder
            lucide="ItalicIcon"
            tabler="IconItalic"
            hugeicons="TextItalicIcon"
            phosphor="TextItalicIcon"
            remixicon="RiItalic"
          />
        </ToggleGroupItem>
        <ToggleGroupItem id="underline" aria-label={t("examples.toggleGroup.toggleUnderline")}>
          <IconPlaceholder
            lucide="UnderlineIcon"
            tabler="IconUnderline"
            hugeicons="TextUnderlineIcon"
            phosphor="TextUnderlineIcon"
            remixicon="RiUnderline"
          />
        </ToggleGroupItem>
      </ToggleGroup>
    </Example>
  )
}

function ToggleGroupVerticalOutline() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.heading.h016")}>
      <ToggleGroup
        variant="outline"
        defaultSelectedKeys={["all"]}
        orientation="vertical"
        size="sm"
      >
        <ToggleGroupItem id="all" aria-label={t("examples.toggleGroup.toggleAll")}>
          {t("visitor.all")}
        </ToggleGroupItem>
        <ToggleGroupItem id="active" aria-label={t("examples.aria.a033")}>
          {t("examples.status.active")}
        </ToggleGroupItem>
        <ToggleGroupItem id="completed" aria-label={t("examples.aria.a036")}>
          {t("examples.status.completed")}
        </ToggleGroupItem>
        <ToggleGroupItem id="archived" aria-label={t("examples.aria.a034")}>
          {t("ui.archived")}
        </ToggleGroupItem>
      </ToggleGroup>
    </Example>
  )
}

function ToggleGroupVerticalOutlineWithIcons() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.heading.h017")}>
      <ToggleGroup
        variant="outline"
        selectionMode="multiple"
        orientation="vertical"
        size="sm"
      >
        <ToggleGroupItem id="bold" aria-label={t("examples.toggle.bold")}>
          <IconPlaceholder
            lucide="BoldIcon"
            tabler="IconBold"
            hugeicons="TextBoldIcon"
            phosphor="TextBIcon"
            remixicon="RiBold"
          />
        </ToggleGroupItem>
        <ToggleGroupItem id="italic" aria-label={t("examples.toggle.italic")}>
          <IconPlaceholder
            lucide="ItalicIcon"
            tabler="IconItalic"
            hugeicons="TextItalicIcon"
            phosphor="TextItalicIcon"
            remixicon="RiItalic"
          />
        </ToggleGroupItem>
        <ToggleGroupItem id="underline" aria-label={t("examples.toggleGroup.toggleUnderline")}>
          <IconPlaceholder
            lucide="UnderlineIcon"
            tabler="IconUnderline"
            hugeicons="TextUnderlineIcon"
            phosphor="TextUnderlineIcon"
            remixicon="RiUnderline"
          />
        </ToggleGroupItem>
      </ToggleGroup>
    </Example>
  )
}

function ToggleGroupFontWeightSelector() {
  const { t } = useTranslations()
  const [fontWeight, setFontWeight] = React.useState("normal")
  return (
    <Example title={t("examples.heading.h018")}>
      <Field>
        <FieldLabel>{t("examples.toggleGroup.fontWeight")}</FieldLabel>
        <ToggleGroup
          selectedKeys={[fontWeight]}
          onSelectionChange={(value) => {
            setFontWeight((Array.from(value)[0] as string) ?? "normal")
          }}
          variant="outline"
          spacing={2}
          size="lg"
        >
          <ToggleGroupItem
            id="light"
            aria-label={t("examples.light")}
            className="flex size-16 flex-col items-center justify-center rounded-xl"
          >
            <span className="text-2xl leading-none font-light">Aa</span>
            <span className="text-xs text-muted-foreground">{t("examples.light")}</span>
          </ToggleGroupItem>
          <ToggleGroupItem
            id="normal"
            aria-label={t("examples.toggleGroup.normal")}
            className="flex size-16 flex-col items-center justify-center rounded-xl"
          >
            <span className="text-2xl leading-none font-normal">Aa</span>
            <span className="text-xs text-muted-foreground">{t("examples.toggleGroup.normal")}</span>
          </ToggleGroupItem>
          <ToggleGroupItem
            id="medium"
            aria-label={t("examples.shared.medium")}
            className="flex size-16 flex-col items-center justify-center rounded-xl"
          >
            <span className="text-2xl leading-none font-medium">Aa</span>
            <span className="text-xs text-muted-foreground">{t("examples.shared.medium")}</span>
          </ToggleGroupItem>
          <ToggleGroupItem
            id="bold"
            aria-label={t("examples.toggleGroup.bold")}
            className="flex size-16 flex-col items-center justify-center rounded-xl"
          >
            <span className="text-2xl leading-none font-bold">Aa</span>
            <span className="text-xs text-muted-foreground">{t("examples.toggleGroup.bold")}</span>
          </ToggleGroupItem>
        </ToggleGroup>
        <FieldDescription>
          Use{" "}
          <code className="rounded-md bg-muted px-1 py-0.5 font-mono">
            font-{fontWeight}
          </code>{" "}
          to set the font weight.
        </FieldDescription>
      </Field>
    </Example>
  )
}

function ToggleGroupVerticalWithSpacing() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.heading.h019")}>
      <ToggleGroup
        size="sm"
        defaultSelectedKeys={["top"]}
        orientation="vertical"
        spacing={1}
      >
        <ToggleGroupItem id="top" aria-label={t("examples.toggleGroup.toggleTop")}>
          {t("examples.dropdownMenu.top")}
        </ToggleGroupItem>
        <ToggleGroupItem id="bottom" aria-label={t("examples.toggleGroup.toggleBottom")}>
          {t("examples.dropdownMenu.bottom")}
        </ToggleGroupItem>
        <ToggleGroupItem id="left" aria-label={t("examples.toggleGroup.toggleLeft")}>
          {t("visitor.left")}
        </ToggleGroupItem>
        <ToggleGroupItem id="right" aria-label={t("examples.toggleGroup.toggleRight")}>
          {t("examples.dropdownMenu.right")}
        </ToggleGroupItem>
      </ToggleGroup>
    </Example>
  )
}
