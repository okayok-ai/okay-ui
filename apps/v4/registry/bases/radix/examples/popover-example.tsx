"use client"

import { useTranslations } from "@/lib/i18n/use-translations"

import {
  Example,
  ExampleWrapper,
} from "@/registry/bases/radix/components/example"
import { Button } from "@/registry/bases/radix/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/registry/bases/radix/ui/dialog"
import { Field, FieldGroup, FieldLabel } from "@/registry/bases/radix/ui/field"
import { Input } from "@/registry/bases/radix/ui/input"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/registry/bases/radix/ui/popover"

export default function PopoverExample() {
  return (
    <ExampleWrapper>
      <PopoverBasic />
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
      <Popover>
        <PopoverTrigger asChild>
          <Button variant="outline">{t("examples.shared.openPopover")}</Button>
        </PopoverTrigger>
        <PopoverContent align="start">
          <PopoverHeader>
            <PopoverTitle>{t("examples.dimensions")}</PopoverTitle>
            <PopoverDescription>
              {t("visitor.setTheDimensionsForTheLayer")}
            </PopoverDescription>
          </PopoverHeader>
        </PopoverContent>
      </Popover>
    </Example>
  )
}

function PopoverWithForm() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.section.s016")}>
      <Popover>
        <PopoverTrigger asChild>
          <Button variant="outline">{t("examples.shared.openPopover")}</Button>
        </PopoverTrigger>
        <PopoverContent className="w-64" align="start">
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
        </PopoverContent>
      </Popover>
    </Example>
  )
}

function PopoverAlignments() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.heading.h106")}>
      <div className="flex gap-6">
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline" size="sm">
              {t("ui.liveWaveform.start")}
            </Button>
          </PopoverTrigger>
          <PopoverContent align="start" className="w-40">
            {t("visitor.alignedToStart")}
          </PopoverContent>
        </Popover>
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline" size="sm">
              {t("visitor.center")}
            </Button>
          </PopoverTrigger>
          <PopoverContent align="center" className="w-40">
            {t("visitor.alignedToCenter")}
          </PopoverContent>
        </Popover>
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline" size="sm">
              {t("visitor.end")}
            </Button>
          </PopoverTrigger>
          <PopoverContent align="end" className="w-40">
            {t("visitor.alignedToEnd")}
          </PopoverContent>
        </Popover>
      </div>
    </Example>
  )
}

function PopoverInDialog() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.section.s004")}>
      <Dialog>
        <DialogTrigger asChild>
          <Button variant="outline">{t("examples.openDialog")}</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t("examples.more.m068")}</DialogTitle>
            <DialogDescription>
              {t("examples.phrase.p045")}
            </DialogDescription>
          </DialogHeader>
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" className="w-fit">
                {t("examples.shared.openPopover")}
              </Button>
            </PopoverTrigger>
            <PopoverContent align="start">
              <PopoverHeader>
                <PopoverTitle>{t("examples.more.m069")}</PopoverTitle>
                <PopoverDescription>
                  This popover appears inside a dialog. Click the button to open
                  it.
                </PopoverDescription>
              </PopoverHeader>
            </PopoverContent>
          </Popover>
        </DialogContent>
      </Dialog>
    </Example>
  )
}
