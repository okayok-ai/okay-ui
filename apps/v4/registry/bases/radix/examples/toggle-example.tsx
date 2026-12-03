"use client"

import { useTranslations } from "@/lib/i18n/use-translations"

import {
  Example,
  ExampleWrapper,
} from "@/registry/bases/radix/components/example"
import { Button } from "@/registry/bases/radix/ui/button"
import { Toggle } from "@/registry/bases/radix/ui/toggle"
import { IconPlaceholder } from "@/app/(create)/components/icon-placeholder"

export default function ToggleExample() {
  return (
    <ExampleWrapper>
      <ToggleBasic />
      <ToggleOutline />
      <ToggleSizes />
      <ToggleWithButtonText />
      <ToggleWithButtonIcon />
      <ToggleWithButtonIconText />
      <ToggleDisabled />
      <ToggleWithIcon />
    </ExampleWrapper>
  )
}

function ToggleBasic() {
  const { t } = useTranslations()
  return (
    <Example title={t("visitor.basic")}>
      <div className="flex flex-wrap items-center gap-2">
        <Toggle aria-label={t("examples.toggle.bold")} defaultPressed>
          <IconPlaceholder
            lucide="BoldIcon"
            tabler="IconBold"
            hugeicons="TextBoldIcon"
            phosphor="TextBIcon"
            remixicon="RiBold"
          />
        </Toggle>
        <Toggle aria-label={t("examples.toggle.italic")}>
          <IconPlaceholder
            lucide="ItalicIcon"
            tabler="IconItalic"
            hugeicons="TextItalicIcon"
            phosphor="TextItalicIcon"
            remixicon="RiItalic"
          />
        </Toggle>
        <Toggle aria-label={t("examples.toggleGroup.toggleUnderline")}>
          <IconPlaceholder
            lucide="UnderlineIcon"
            tabler="IconUnderline"
            hugeicons="TextUnderlineIcon"
            phosphor="TextUnderlineIcon"
            remixicon="RiUnderline"
          />
        </Toggle>
      </div>
    </Example>
  )
}

function ToggleOutline() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.outline")}>
      <div className="flex flex-wrap items-center gap-2">
        <Toggle variant="outline" aria-label={t("examples.toggle.italic")}>
          <IconPlaceholder
            lucide="ItalicIcon"
            tabler="IconItalic"
            hugeicons="TextItalicIcon"
            phosphor="TextItalicIcon"
            remixicon="RiItalic"
            data-icon="inline-start"
          />
          {t("ui.italic")}
        </Toggle>
        <Toggle variant="outline" aria-label={t("examples.toggle.bold")}>
          <IconPlaceholder
            lucide="BoldIcon"
            tabler="IconBold"
            hugeicons="TextBoldIcon"
            phosphor="TextBIcon"
            remixicon="RiBold"
            data-icon="inline-start"
          />
          {t("examples.toggleGroup.bold")}
        </Toggle>
      </div>
    </Example>
  )
}

function ToggleSizes() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.section.s002")}>
      <div className="flex flex-wrap items-center gap-2">
        <Toggle variant="outline" aria-label={t("examples.toggle.small")} size="sm">
          {t("examples.small")}
        </Toggle>
        <Toggle variant="outline" aria-label={t("examples.toggle.default")} size="default">
          {t("create.default")}
        </Toggle>
        <Toggle variant="outline" aria-label={t("examples.toggle.large")} size="lg">
          {t("examples.large")}
        </Toggle>
      </div>
    </Example>
  )
}

function ToggleWithButtonText() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.heading.h020")}>
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-2">
          <Button size="sm" variant="outline">
            {t("examples.button")}
          </Button>
          <Toggle variant="outline" aria-label={t("examples.aria.a043")} size="sm">
            {t("ui.sidebar.toggle")}
          </Toggle>
        </div>
        <div className="flex items-center gap-2">
          <Button size="default" variant="outline">
            {t("examples.button")}
          </Button>
          <Toggle variant="outline" aria-label={t("examples.toggle.default")} size="default">
            {t("ui.sidebar.toggle")}
          </Toggle>
        </div>
        <div className="flex items-center gap-2">
          <Button size="lg" variant="outline">
            {t("examples.button")}
          </Button>
          <Toggle variant="outline" aria-label={t("examples.aria.a040")} size="lg">
            {t("ui.sidebar.toggle")}
          </Toggle>
        </div>
      </div>
    </Example>
  )
}

function ToggleWithButtonIcon() {
  const { t } = useTranslations()

  return (
    <Example title={t("examples.heading.h021")}>
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon-sm">
            <IconPlaceholder
              lucide="BoldIcon"
              tabler="IconBold"
              hugeicons="TextBoldIcon"
              phosphor="TextBIcon"
              remixicon="RiBold"
            />
          </Button>
          <Toggle variant="outline" aria-label={t("examples.aria.a044")} size="sm">
            <IconPlaceholder
              lucide="BoldIcon"
              tabler="IconBold"
              hugeicons="TextBoldIcon"
              phosphor="TextBIcon"
              remixicon="RiBold"
            />
          </Toggle>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon">
            <IconPlaceholder
              lucide="ItalicIcon"
              tabler="IconItalic"
              hugeicons="TextItalicIcon"
              phosphor="TextItalicIcon"
              remixicon="RiItalic"
            />
          </Button>
          <Toggle
            variant="outline"
            aria-label={t("examples.aria.a037")}
            size="default"
          >
            <IconPlaceholder
              lucide="ItalicIcon"
              tabler="IconItalic"
              hugeicons="TextItalicIcon"
              phosphor="TextItalicIcon"
              remixicon="RiItalic"
            />
          </Toggle>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon-lg">
            <IconPlaceholder
              lucide="UnderlineIcon"
              tabler="IconUnderline"
              hugeicons="TextUnderlineIcon"
              phosphor="TextUnderlineIcon"
              remixicon="RiUnderline"
            />
          </Button>
          <Toggle variant="outline" aria-label={t("examples.aria.a041")} size="lg">
            <IconPlaceholder
              lucide="UnderlineIcon"
              tabler="IconUnderline"
              hugeicons="TextUnderlineIcon"
              phosphor="TextUnderlineIcon"
              remixicon="RiUnderline"
            />
          </Toggle>
        </div>
      </div>
    </Example>
  )
}

function ToggleWithButtonIconText() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.heading.h022")}>
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-2">
          <Button size="sm" variant="outline">
            <IconPlaceholder
              lucide="BoldIcon"
              tabler="IconBold"
              hugeicons="TextBoldIcon"
              data-icon="inline-start"
              phosphor="TextBIcon"
              remixicon="RiBold"
            />
            {t("examples.button")}
          </Button>
          <Toggle variant="outline" aria-label={t("examples.aria.a045")} size="sm">
            <IconPlaceholder
              lucide="BoldIcon"
              tabler="IconBold"
              hugeicons="TextBoldIcon"
              phosphor="TextBIcon"
              remixicon="RiBold"
              data-icon="inline-start"
            />
            {t("ui.sidebar.toggle")}
          </Toggle>
        </div>
        <div className="flex items-center gap-2">
          <Button size="default" variant="outline">
            <IconPlaceholder
              lucide="ItalicIcon"
              tabler="IconItalic"
              hugeicons="TextItalicIcon"
              data-icon="inline-start"
              phosphor="TextItalicIcon"
              remixicon="RiItalic"
            />
            {t("examples.button")}
          </Button>
          <Toggle
            variant="outline"
            aria-label={t("examples.aria.a038")}
            size="default"
          >
            <IconPlaceholder
              lucide="ItalicIcon"
              tabler="IconItalic"
              hugeicons="TextItalicIcon"
              phosphor="TextItalicIcon"
              remixicon="RiItalic"
              data-icon="inline-start"
            />
            {t("ui.sidebar.toggle")}
          </Toggle>
        </div>
        <div className="flex items-center gap-2">
          <Button size="lg" variant="outline">
            <IconPlaceholder
              lucide="UnderlineIcon"
              tabler="IconUnderline"
              hugeicons="TextUnderlineIcon"
              phosphor="TextUnderlineIcon"
              remixicon="RiUnderline"
              data-icon="inline-start"
            />
            {t("examples.button")}
          </Button>
          <Toggle variant="outline" aria-label={t("examples.aria.a042")} size="lg">
            <IconPlaceholder
              lucide="UnderlineIcon"
              tabler="IconUnderline"
              hugeicons="TextUnderlineIcon"
              phosphor="TextUnderlineIcon"
              remixicon="RiUnderline"
              data-icon="inline-start"
            />
            {t("ui.sidebar.toggle")}
          </Toggle>
        </div>
      </div>
    </Example>
  )
}

function ToggleDisabled() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.disabled")}>
      <div className="flex flex-wrap items-center gap-2">
        <Toggle aria-label={t("examples.toggle.disabled")} disabled>
          {t("examples.disabled")}
        </Toggle>
        <Toggle variant="outline" aria-label={t("examples.toggle.disabledOutline")} disabled>
          {t("examples.disabled")}
        </Toggle>
      </div>
    </Example>
  )
}

function ToggleWithIcon() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.navigationMenu.withIcon")}>
      <div className="flex flex-wrap items-center gap-2">
        <Toggle aria-label={t("examples.toggle.bookmark")} defaultPressed>
          <IconPlaceholder
            lucide="BookmarkIcon"
            tabler="IconBookmark"
            hugeicons="BookmarkIcon"
            phosphor="BookmarkIcon"
            remixicon="RiBookmarkLine"
            className="group-data-[state=on]/toggle:fill-accent-foreground"
          />
        </Toggle>
        <Toggle variant="outline" aria-label={t("examples.aria.a035")}>
          <IconPlaceholder
            lucide="BookmarkIcon"
            tabler="IconBookmark"
            hugeicons="BookmarkIcon"
            phosphor="BookmarkIcon"
            remixicon="RiBookmarkLine"
            className="group-data-[state=on]/toggle:fill-accent-foreground"
            data-icon="inline-start"
          />
          {t("visitor.bookmark")}
        </Toggle>
      </div>
    </Example>
  )
}
