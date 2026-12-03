"use client"

import { useTranslations } from "@/lib/i18n/use-translations"

import {
  Example,
  ExampleWrapper,
} from "@/registry/bases/aria/components/example"
import { Button } from "@/registry/bases/aria/ui/button"
import {
  Dialog,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/registry/bases/aria/ui/dialog"
import { Field, FieldGroup, FieldLabel } from "@/registry/bases/aria/ui/field"
import { Input } from "@/registry/bases/aria/ui/input"
import {
  Popover,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/registry/bases/aria/ui/popover"

export default function PopoverExample() {
  return (
    <ExampleWrapper>
      <PopoverBasic />
      <PopoverSides />
      <PopoverWithForm />
      <PopoverAlignments />
      <PopoverInDialog />
    </ExampleWrapper>
  )
}

function PopoverBasic() {
  const { t } = useTranslations()
  return (
    <Example title={t("visitor.basic")}>
      <PopoverTrigger>
        <Button variant="outline" className="w-fit">
          {t("examples.shared.openPopover")}
        </Button>
        <Popover placement="bottom start">
          <PopoverHeader>
            <PopoverTitle>{t("examples.dimensions")}</PopoverTitle>
            <PopoverDescription>
              {t("visitor.setTheDimensionsForTheLayer")}
            </PopoverDescription>
          </PopoverHeader>
        </Popover>
      </PopoverTrigger>
    </Example>
  )
}

function PopoverSides() {
  const { t } = useTranslations()

  return (
    <Example title={t("examples.section.s003")}>
      <div className="flex flex-col gap-2">
        <div className="flex flex-wrap gap-2">
          {(["start", "left", "top"] as const).map((placement) => {
            return (
              <PopoverTrigger key={placement}>
                <Button variant="outline" className="w-fit capitalize">
                  {placement}
                </Button>
                <Popover placement={placement} className="w-40">
                  <p>Popover on {placement}</p>
                </Popover>
              </PopoverTrigger>
            )
          })}
        </div>
        <div className="flex flex-wrap gap-2">
          {(["bottom", "right", "end"] as const).map((placement) => {
            return (
              <PopoverTrigger key={placement}>
                <Button variant="outline" className="w-fit capitalize">
                  {placement}
                </Button>
                <Popover placement={placement} className="w-40">
                  <p>Popover on {placement}</p>
                </Popover>
              </PopoverTrigger>
            )
          })}
        </div>
      </div>
    </Example>
  )
}

function PopoverWithForm() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.section.s016")}>
      <PopoverTrigger>
        <Button variant="outline">{t("examples.shared.openPopover")}</Button>
        <Popover className="w-64" placement="bottom start">
          <PopoverHeader>
            <PopoverTitle>{t("examples.dimensions")}</PopoverTitle>
            <PopoverDescription>
              {t("visitor.setTheDimensionsForTheLayer")}
            </PopoverDescription>
          </PopoverHeader>
          <FieldGroup className="gap-4">
            <Field orientation="horizontal">
              <FieldLabel htmlFor="width" className="w-1/2">
                {t("examples.popover.width")}
              </FieldLabel>
              <Input id="width" defaultValue="100%" />
            </Field>
            <Field orientation="horizontal">
              <FieldLabel htmlFor="height" className="w-1/2">
                {t("examples.popover.height")}
              </FieldLabel>
              <Input id="height" defaultValue="25px" />
            </Field>
          </FieldGroup>
        </Popover>
      </PopoverTrigger>
    </Example>
  )
}

function PopoverAlignments() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.heading.h106")}>
      <div className="flex gap-6">
        <PopoverTrigger>
          <Button variant="outline" size="sm">
            {t("ui.liveWaveform.start")}
          </Button>
          <Popover placement="bottom start" className="w-40">
            {t("visitor.alignedToStart")}
          </Popover>
        </PopoverTrigger>
        <PopoverTrigger>
          <Button variant="outline" size="sm">
            {t("visitor.center")}
          </Button>
          <Popover placement="bottom" className="w-40">
            {t("visitor.alignedToCenter")}
          </Popover>
        </PopoverTrigger>
        <PopoverTrigger>
          <Button variant="outline" size="sm">
            {t("visitor.end")}
          </Button>
          <Popover placement="bottom end" className="w-40">
            {t("visitor.alignedToEnd")}
          </Popover>
        </PopoverTrigger>
      </div>
    </Example>
  )
}

function PopoverInDialog() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.section.s004")}>
      <DialogTrigger>
        <Button variant="outline">{t("examples.openDialog")}</Button>
        <Dialog>
          <DialogHeader>
            <DialogTitle>{t("examples.more.m068")}</DialogTitle>
            <DialogDescription>
              {t("examples.phrase.p045")}
            </DialogDescription>
          </DialogHeader>
          <PopoverTrigger>
            <Button variant="outline" className="w-fit">
              {t("examples.shared.openPopover")}
            </Button>
            <Popover placement="bottom start">
              <PopoverHeader>
                <PopoverTitle>{t("examples.more.m069")}</PopoverTitle>
                <PopoverDescription>
                  This popover appears inside a dialog. Click the button to open
                  it.
                </PopoverDescription>
              </PopoverHeader>
            </Popover>
          </PopoverTrigger>
        </Dialog>
      </DialogTrigger>
    </Example>
  )
}
