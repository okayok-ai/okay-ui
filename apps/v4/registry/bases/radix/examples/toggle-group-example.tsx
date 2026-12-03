"use client"

import { useTranslations } from "@/lib/i18n/use-translations"

import * as React from "react"

import {
  Example,
  ExampleWrapper,
} from "@/registry/bases/radix/components/example"
import {
  Field,
  FieldDescription,
  FieldLabel,
} from "@/registry/bases/radix/ui/field"
import { Input } from "@/registry/bases/radix/ui/input"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/registry/bases/radix/ui/select"
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@/registry/bases/radix/ui/toggle-group"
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
      <ToggleGroup type="multiple" spacing={1}>
        <ToggleGroupItem value="bold" aria-label={t("examples.toggle.bold")}>
          <IconPlaceholder
            lucide="BoldIcon"
            tabler="IconBold"
            hugeicons="TextBoldIcon"
            phosphor="TextBIcon"
            remixicon="RiBold"
          />
        </ToggleGroupItem>
        <ToggleGroupItem value="italic" aria-label={t("examples.toggle.italic")}>
          <IconPlaceholder
            lucide="ItalicIcon"
            tabler="IconItalic"
            hugeicons="TextItalicIcon"
            phosphor="TextItalicIcon"
            remixicon="RiItalic"
          />
        </ToggleGroupItem>
        <ToggleGroupItem value="underline" aria-label={t("examples.toggleGroup.toggleUnderline")}>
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
      <ToggleGroup variant="outline" type="single" defaultValue="all">
        <ToggleGroupItem value="all" aria-label={t("examples.toggleGroup.toggleAll")}>
          {t("visitor.all")}
        </ToggleGroupItem>
        <ToggleGroupItem value="missed" aria-label={t("examples.toggleGroup.toggleMissed")}>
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
      <ToggleGroup variant="outline" type="multiple" size="sm">
        <ToggleGroupItem value="bold" aria-label={t("examples.toggle.bold")}>
          <IconPlaceholder
            lucide="BoldIcon"
            tabler="IconBold"
            hugeicons="TextBoldIcon"
            phosphor="TextBIcon"
            remixicon="RiBold"
          />
        </ToggleGroupItem>
        <ToggleGroupItem value="italic" aria-label={t("examples.toggle.italic")}>
          <IconPlaceholder
            lucide="ItalicIcon"
            tabler="IconItalic"
            hugeicons="TextItalicIcon"
            phosphor="TextItalicIcon"
            remixicon="RiItalic"
          />
        </ToggleGroupItem>
        <ToggleGroupItem value="underline" aria-label={t("examples.toggleGroup.toggleUnderline")}>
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
        <ToggleGroup
          type="single"
          size="sm"
          defaultValue="top"
          variant="outline"
        >
          <ToggleGroupItem value="top" aria-label={t("examples.toggleGroup.toggleTop")}>
            {t("examples.dropdownMenu.top")}
          </ToggleGroupItem>
          <ToggleGroupItem value="bottom" aria-label={t("examples.toggleGroup.toggleBottom")}>
            {t("examples.dropdownMenu.bottom")}
          </ToggleGroupItem>
          <ToggleGroupItem value="left" aria-label={t("examples.toggleGroup.toggleLeft")}>
            {t("visitor.left")}
          </ToggleGroupItem>
          <ToggleGroupItem value="right" aria-label={t("examples.toggleGroup.toggleRight")}>
            {t("examples.dropdownMenu.right")}
          </ToggleGroupItem>
        </ToggleGroup>
        <ToggleGroup type="single" defaultValue="top" variant="outline">
          <ToggleGroupItem value="top" aria-label={t("examples.toggleGroup.toggleTop")}>
            {t("examples.dropdownMenu.top")}
          </ToggleGroupItem>
          <ToggleGroupItem value="bottom" aria-label={t("examples.toggleGroup.toggleBottom")}>
            {t("examples.dropdownMenu.bottom")}
          </ToggleGroupItem>
          <ToggleGroupItem value="left" aria-label={t("examples.toggleGroup.toggleLeft")}>
            {t("visitor.left")}
          </ToggleGroupItem>
          <ToggleGroupItem value="right" aria-label={t("examples.toggleGroup.toggleRight")}>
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
      <ToggleGroup type="single" size="sm" defaultValue="top" spacing={2}>
        <ToggleGroupItem value="top" aria-label={t("examples.toggleGroup.toggleTop")}>
          {t("examples.dropdownMenu.top")}
        </ToggleGroupItem>
        <ToggleGroupItem value="bottom" aria-label={t("examples.toggleGroup.toggleBottom")}>
          {t("examples.dropdownMenu.bottom")}
        </ToggleGroupItem>
        <ToggleGroupItem value="left" aria-label={t("examples.toggleGroup.toggleLeft")}>
          {t("visitor.left")}
        </ToggleGroupItem>
        <ToggleGroupItem value="right" aria-label={t("examples.toggleGroup.toggleRight")}>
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
      <ToggleGroup type="multiple" variant="outline" spacing={1} size="sm">
        <ToggleGroupItem
          value="star"
          aria-label={t("examples.aria.a046")}
          className="aria-pressed:*:[svg]:stroke-foregfill-foreground aria-pressed:bg-transparent aria-pressed:*:[svg]:fill-foreground"
        >
          <IconPlaceholder
            lucide="StarIcon"
            tabler="IconStar"
            hugeicons="StarIcon"
            phosphor="StarIcon"
            remixicon="RiStarLine"
            data-icon="inline-start"
          />
          {t("visitor.star")}
        </ToggleGroupItem>
        <ToggleGroupItem
          value="heart"
          aria-label={t("examples.aria.a039")}
          className="aria-pressed:bg-transparent aria-pressed:*:[svg]:fill-foreground aria-pressed:*:[svg]:stroke-foreground"
        >
          <IconPlaceholder
            lucide="HeartIcon"
            tabler="IconHeart"
            hugeicons="FavouriteIcon"
            phosphor="HeartIcon"
            remixicon="RiHeartLine"
            data-icon="inline-start"
          />
          {t("visitor.heart")}
        </ToggleGroupItem>
        <ToggleGroupItem
          value="bookmark"
          aria-label={t("examples.toggle.bookmark")}
          className="aria-pressed:bg-transparent aria-pressed:*:[svg]:fill-foreground aria-pressed:*:[svg]:stroke-foreground"
        >
          <IconPlaceholder
            lucide="BookmarkIcon"
            tabler="IconBookmark"
            hugeicons="BookmarkIcon"
            phosphor="BookmarkIcon"
            remixicon="RiBookmarkLine"
            data-icon="inline-start"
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
      <ToggleGroup type="single" defaultValue="all" variant="outline" size="sm">
        <ToggleGroupItem value="all" aria-label={t("visitor.all")}>
          {t("visitor.all")}
        </ToggleGroupItem>
        <ToggleGroupItem value="active" aria-label={t("examples.aria.a005")}>
          {t("examples.status.active")}
        </ToggleGroupItem>
        <ToggleGroupItem value="completed" aria-label={t("examples.aria.a006")}>
          {t("examples.status.completed")}
        </ToggleGroupItem>
        <ToggleGroupItem value="archived" aria-label={t("ui.archived")}>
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
        type="single"
        defaultValue="today"
        variant="outline"
        size="sm"
        spacing={2}
      >
        <ToggleGroupItem value="today" aria-label={t("examples.marker.today")}>
          {t("examples.marker.today")}
        </ToggleGroupItem>
        <ToggleGroupItem value="week" aria-label={t("examples.phrase.p008")}>
          {t("examples.phrase.p008")}
        </ToggleGroupItem>
        <ToggleGroupItem value="month" aria-label={t("examples.phrase.p009")}>
          {t("examples.phrase.p009")}
        </ToggleGroupItem>
        <ToggleGroupItem value="year" aria-label={t("examples.phrase.p010")}>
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
      <ToggleGroup
        type="single"
        defaultValue="newest"
        variant="outline"
        size="sm"
      >
        <ToggleGroupItem value="newest" aria-label={t("examples.aria.a017")}>
          <IconPlaceholder
            lucide="ArrowDownIcon"
            tabler="IconArrowDown"
            hugeicons="ArrowDownIcon"
            phosphor="ArrowDownIcon"
            remixicon="RiArrowDownLine"
            data-icon="inline-start"
          />
          {t("examples.sort.newest")}
        </ToggleGroupItem>
        <ToggleGroupItem value="oldest" aria-label={t("examples.aria.a018")}>
          <IconPlaceholder
            lucide="ArrowUpIcon"
            tabler="IconArrowUp"
            hugeicons="ArrowUpIcon"
            phosphor="ArrowUpIcon"
            remixicon="RiArrowUpLine"
            data-icon="inline-start"
          />
          {t("examples.sort.oldest")}
        </ToggleGroupItem>
        <ToggleGroupItem value="popular" aria-label={t("examples.aria.a021")}>
          <IconPlaceholder
            lucide="TrendingUpIcon"
            tabler="IconTrendingUp"
            hugeicons="TradeUpIcon"
            phosphor="TrendUpIcon"
            remixicon="RiLineChartLine"
            data-icon="inline-start"
          />
          {t("examples.sort.popular")}
        </ToggleGroupItem>
      </ToggleGroup>
    </Example>
  )
}

function ToggleGroupWithInputAndSelect() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.heading.h015")}>
      <div className="flex items-center gap-2">
        <Input type="search" placeholder={t("command.search")} className="flex-1" />
        <Select defaultValue="all">
          <SelectTrigger className="w-32">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectItem value="all">{t("visitor.all")}</SelectItem>
              <SelectItem value="active">{t("examples.status.s02")}</SelectItem>
              <SelectItem value="archived">{t("ui.archived")}</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
        <ToggleGroup type="single" defaultValue="grid" variant="outline">
          <ToggleGroupItem value="grid" aria-label={t("examples.aria.a012")}>
            {t("examples.layout.grid")}
          </ToggleGroupItem>
          <ToggleGroupItem value="list" aria-label={t("examples.aria.a016")}>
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
      <ToggleGroup type="multiple" orientation="vertical" spacing={2}>
        <ToggleGroupItem value="bold" aria-label={t("examples.toggle.bold")}>
          <IconPlaceholder
            lucide="BoldIcon"
            tabler="IconBold"
            hugeicons="TextBoldIcon"
            phosphor="TextBIcon"
            remixicon="RiBold"
          />
        </ToggleGroupItem>
        <ToggleGroupItem value="italic" aria-label={t("examples.toggle.italic")}>
          <IconPlaceholder
            lucide="ItalicIcon"
            tabler="IconItalic"
            hugeicons="TextItalicIcon"
            phosphor="TextItalicIcon"
            remixicon="RiItalic"
          />
        </ToggleGroupItem>
        <ToggleGroupItem value="underline" aria-label={t("examples.toggleGroup.toggleUnderline")}>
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
        type="single"
        defaultValue="all"
        orientation="vertical"
        size="sm"
      >
        <ToggleGroupItem value="all" aria-label={t("examples.toggleGroup.toggleAll")}>
          {t("visitor.all")}
        </ToggleGroupItem>
        <ToggleGroupItem value="active" aria-label={t("examples.aria.a033")}>
          {t("examples.status.active")}
        </ToggleGroupItem>
        <ToggleGroupItem value="completed" aria-label={t("examples.aria.a036")}>
          {t("examples.status.completed")}
        </ToggleGroupItem>
        <ToggleGroupItem value="archived" aria-label={t("examples.aria.a034")}>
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
        type="multiple"
        orientation="vertical"
        size="sm"
      >
        <ToggleGroupItem value="bold" aria-label={t("examples.toggle.bold")}>
          <IconPlaceholder
            lucide="BoldIcon"
            tabler="IconBold"
            hugeicons="TextBoldIcon"
            phosphor="TextBIcon"
            remixicon="RiBold"
          />
        </ToggleGroupItem>
        <ToggleGroupItem value="italic" aria-label={t("examples.toggle.italic")}>
          <IconPlaceholder
            lucide="ItalicIcon"
            tabler="IconItalic"
            hugeicons="TextItalicIcon"
            phosphor="TextItalicIcon"
            remixicon="RiItalic"
          />
        </ToggleGroupItem>
        <ToggleGroupItem value="underline" aria-label={t("examples.toggleGroup.toggleUnderline")}>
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
          type="single"
          value={fontWeight}
          onValueChange={(value) => setFontWeight(value)}
          variant="outline"
          spacing={2}
          size="lg"
        >
          <ToggleGroupItem
            value="light"
            aria-label={t("examples.light")}
            className="flex size-16 flex-col items-center justify-center rounded-xl"
          >
            <span className="text-2xl leading-none font-light">Aa</span>
            <span className="text-xs text-muted-foreground">{t("examples.light")}</span>
          </ToggleGroupItem>
          <ToggleGroupItem
            value="normal"
            aria-label={t("examples.toggleGroup.normal")}
            className="flex size-16 flex-col items-center justify-center rounded-xl"
          >
            <span className="text-2xl leading-none font-normal">Aa</span>
            <span className="text-xs text-muted-foreground">{t("examples.toggleGroup.normal")}</span>
          </ToggleGroupItem>
          <ToggleGroupItem
            value="medium"
            aria-label={t("examples.shared.medium")}
            className="flex size-16 flex-col items-center justify-center rounded-xl"
          >
            <span className="text-2xl leading-none font-medium">Aa</span>
            <span className="text-xs text-muted-foreground">{t("examples.shared.medium")}</span>
          </ToggleGroupItem>
          <ToggleGroupItem
            value="bold"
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
        type="single"
        size="sm"
        defaultValue="top"
        orientation="vertical"
        spacing={2}
      >
        <ToggleGroupItem value="top" aria-label={t("examples.toggleGroup.toggleTop")}>
          {t("examples.dropdownMenu.top")}
        </ToggleGroupItem>
        <ToggleGroupItem value="bottom" aria-label={t("examples.toggleGroup.toggleBottom")}>
          {t("examples.dropdownMenu.bottom")}
        </ToggleGroupItem>
        <ToggleGroupItem value="left" aria-label={t("examples.toggleGroup.toggleLeft")}>
          {t("visitor.left")}
        </ToggleGroupItem>
        <ToggleGroupItem value="right" aria-label={t("examples.toggleGroup.toggleRight")}>
          {t("examples.dropdownMenu.right")}
        </ToggleGroupItem>
      </ToggleGroup>
    </Example>
  )
}
