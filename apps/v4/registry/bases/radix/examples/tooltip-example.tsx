"use client"

import { useTranslations } from "@/lib/i18n/use-translations"

import {
  Example,
  ExampleWrapper,
} from "@/registry/bases/radix/components/example"
import { Button } from "@/registry/bases/radix/ui/button"
import { Kbd } from "@/registry/bases/radix/ui/kbd"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/registry/bases/radix/ui/tooltip"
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
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="outline" className="w-fit">
            {t("examples.item.showTooltip")}
          </Button>
        </TooltipTrigger>
        <TooltipContent>
          <p>{t("examples.tooltip.addToLibrary")}</p>
        </TooltipContent>
      </Tooltip>
    </Example>
  )
}

function TooltipSides() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.section.s003")}>
      <div className="flex flex-wrap gap-2">
        {(["top", "right", "bottom", "left"] as const).map((side) => (
          <Tooltip key={side}>
            <TooltipTrigger asChild>
              <Button
                variant="outline"
                className="w-fit capitalize style-sera:uppercase"
              >
                {side}
              </Button>
            </TooltipTrigger>
            <TooltipContent side={side}>
              <p>{t("examples.tooltip.addToLibrary")}</p>
            </TooltipContent>
          </Tooltip>
        ))}
      </div>
    </Example>
  )
}

function TooltipWithIcon() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.navigationMenu.withIcon")}>
      <Tooltip>
        <TooltipTrigger asChild>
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
        </TooltipTrigger>
        <TooltipContent>
          <p>{t("examples.more.m003")}</p>
        </TooltipContent>
      </Tooltip>
    </Example>
  )
}

function TooltipLongContent() {
  const { t } = useTranslations()

  return (
    <Example title={t("examples.section.s041")}>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="outline" className="w-fit">
            {t("examples.item.showTooltip")}
          </Button>
        </TooltipTrigger>
        <TooltipContent>
          To learn more about how this works, check out the docs. If you have
          any questions, please reach out to us.
        </TooltipContent>
      </Tooltip>
    </Example>
  )
}

function TooltipDisabled() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.disabled")}>
      <Tooltip>
        <TooltipTrigger asChild>
          <span className="inline-block w-fit">
            <Button variant="outline" disabled>
              {t("examples.disabled")}
            </Button>
          </span>
        </TooltipTrigger>
        <TooltipContent>
          <p>{t("examples.tooltip.featureCurrentlyUnavailable")}</p>
        </TooltipContent>
      </Tooltip>
    </Example>
  )
}

function TooltipWithKeyboard() {
  const { t } = useTranslations()

  return (
    <Example title={t("examples.heading.h062")}>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="outline" size="icon-sm">
            <IconPlaceholder
              lucide="SaveIcon"
              tabler="IconDeviceFloppy"
              hugeicons="FloppyDiskIcon"
              phosphor="FloppyDiskIcon"
              remixicon="RiSaveLine"
            />
          </Button>
        </TooltipTrigger>
        <TooltipContent>
          Save Changes <Kbd>S</Kbd>
        </TooltipContent>
      </Tooltip>
    </Example>
  )
}

function TooltipOnLink() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.section.s042")}>
      <Tooltip>
        <TooltipTrigger asChild>
          <a
            href="#"
            className="w-fit text-sm text-primary underline-offset-4 hover:underline"
            onClick={(e) => e.preventDefault()}
          >
            {t("examples.learnMore")}
          </a>
        </TooltipTrigger>
        <TooltipContent>
          <p>{t("examples.more.m004")}</p>
        </TooltipContent>
      </Tooltip>
    </Example>
  )
}

function TooltipFormatted() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.section.s043")}>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="outline" className="w-fit">
            {t("examples.status")}
          </Button>
        </TooltipTrigger>
        <TooltipContent>
          <div className="flex flex-col gap-1">
            <p className="font-semibold">Active</p>
            <p className="text-xs opacity-80">{t("examples.phrase.p023")}</p>
          </div>
        </TooltipContent>
      </Tooltip>
    </Example>
  )
}
