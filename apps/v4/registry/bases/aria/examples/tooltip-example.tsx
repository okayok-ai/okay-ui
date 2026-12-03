"use client"

import { useTranslations } from "@/lib/i18n/use-translations"

import { Link } from "react-aria-components"

import {
  Example,
  ExampleWrapper,
} from "@/registry/bases/aria/components/example"
import { Button } from "@/registry/bases/aria/ui/button"
import { Kbd } from "@/registry/bases/aria/ui/kbd"
import { Tooltip, TooltipTrigger } from "@/registry/bases/aria/ui/tooltip"
import { IconPlaceholder } from "@/app/(create)/components/icon-placeholder"

export default function TooltipExample() {
  return (
    <ExampleWrapper>
      <TooltipBasic />
      <TooltipSides />
      <TooltipWithIcon />
      <TooltipLongContent />
      <TooltipDisabled />
      <TooltipWithKeyboard />
      <TooltipOnLink />
      <TooltipFormatted />
    </ExampleWrapper>
  )
}

function TooltipBasic() {
  const { t } = useTranslations()
  return (
    <Example title={t("visitor.basic")}>
      <TooltipTrigger>
        <Button variant="outline" className="w-fit">
          {t("examples.item.showTooltip")}
        </Button>
        <Tooltip>
          <p>{t("examples.tooltip.addToLibrary")}</p>
        </Tooltip>
      </TooltipTrigger>
    </Example>
  )
}

function TooltipSides() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.section.s003")}>
      <div className="flex flex-wrap gap-2">
        {(["start", "left", "top", "bottom", "right", "end"] as const).map(
          (placement) => (
            <TooltipTrigger key={placement}>
              <Button variant="outline" className="w-fit capitalize">
                {placement}
              </Button>
              <Tooltip placement={placement}>
                <p>{t("examples.tooltip.addToLibrary")}</p>
              </Tooltip>
            </TooltipTrigger>
          )
        )}
      </div>
    </Example>
  )
}

function TooltipWithIcon() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.navigationMenu.withIcon")}>
      <TooltipTrigger>
        <Button variant="ghost" size="icon">
          <IconPlaceholder
            lucide="InfoIcon"
            tabler="IconInfoCircle"
            hugeicons="AlertCircleIcon"
            phosphor="InfoIcon"
            remixicon="RiInformationLine"
          />
          <span className="sr-only">{t("examples.inputGroup.info")}</span>
        </Button>
        <Tooltip>
          <p>{t("examples.more.m003")}</p>
        </Tooltip>
      </TooltipTrigger>
    </Example>
  )
}

function TooltipLongContent() {
  const { t } = useTranslations()

  return (
    <Example title={t("examples.section.s041")}>
      <TooltipTrigger>
        <Button variant="outline" className="w-fit">
          {t("examples.item.showTooltip")}
        </Button>
        <Tooltip>
          To learn more about how this works, check out the docs. If you have
          any questions, please reach out to us.
        </Tooltip>
      </TooltipTrigger>
    </Example>
  )
}

function TooltipDisabled() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.disabled")}>
      <TooltipTrigger>
        <span className="inline-block w-fit">
          <Button variant="outline" isDisabled>
            {t("examples.disabled")}
          </Button>
        </span>
        <Tooltip>
          <p>{t("examples.tooltip.featureCurrentlyUnavailable")}</p>
        </Tooltip>
      </TooltipTrigger>
    </Example>
  )
}

function TooltipWithKeyboard() {
  const { t } = useTranslations()

  return (
    <Example title={t("examples.heading.h062")}>
      <TooltipTrigger>
        <Button variant="outline" size="icon-sm">
          <IconPlaceholder
            lucide="SaveIcon"
            tabler="IconDeviceFloppy"
            hugeicons="FloppyDiskIcon"
            phosphor="FloppyDiskIcon"
            remixicon="RiSaveLine"
          />
        </Button>
        <Tooltip>
          Save Changes <Kbd>S</Kbd>
        </Tooltip>
      </TooltipTrigger>
    </Example>
  )
}

function TooltipOnLink() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.section.s042")}>
      <TooltipTrigger>
        <Link
          href="#"
          className="w-fit text-sm text-primary underline-offset-4 hover:underline"
          onClick={(e) => e.preventDefault()}
        >
          {t("examples.learnMore")}
        </Link>
        <Tooltip>
          <p>{t("examples.more.m004")}</p>
        </Tooltip>
      </TooltipTrigger>
    </Example>
  )
}

function TooltipFormatted() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.section.s043")}>
      <TooltipTrigger>
        <Button variant="outline" className="w-fit">
          {t("examples.status")}
        </Button>
        <Tooltip>
          <div className="flex flex-col gap-1">
            <p className="font-semibold">Active</p>
            <p className="text-xs opacity-80">{t("examples.phrase.p023")}</p>
          </div>
        </Tooltip>
      </TooltipTrigger>
    </Example>
  )
}
