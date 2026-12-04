"use client"

import { useTranslations } from "@/lib/i18n/use-translations"


import { useCopy } from "@/lib/i18n/use-copy"
import * as React from "react"

import { Button } from "@/registry/bases/ui-sdk/ui/button"
import { Card, CardContent, CardFooter } from "@/registry/bases/ui-sdk/ui/card"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/registry/bases/ui-sdk/ui/dialog"
import { Field, FieldGroup, FieldLabel } from "@/registry/bases/ui-sdk/ui/field"
import { Input } from "@/registry/bases/ui-sdk/ui/input"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/registry/bases/ui-sdk/ui/select"
import { Textarea } from "@/registry/bases/ui-sdk/ui/textarea"
import { FONTS } from "@/app/(create)/lib/fonts"
import { useDesignSystemSearchParams } from "@/app/(create)/lib/search-params"

export function TypographySpecimen() {
  const { t } = useTranslations()

  const copyText = useCopy()

  const [params] = useDesignSystemSearchParams()

  const currentFont = React.useMemo(
    () => FONTS.find((font) => font.value === params.font),
    [params.font]
  )

  const currentFontHeading = React.useMemo(
    () => FONTS.find((font) => font.value === params.fontHeading),
    [params.fontHeading]
  )
  const headingLabel =
    currentFontHeading?.name && currentFontHeading.name !== currentFont?.name
      ? currentFontHeading.name
      : t("create.inherit")
  const bodyLabel = currentFont?.name ?? t("create.default")

  return (
    <Card>
      <CardContent className="flex flex-col gap-2">
        <div className="text-xs font-medium text-muted-foreground uppercase">
          {headingLabel} - {bodyLabel}
        </div>
        <p className="cn-font-heading text-2xl font-medium style-sera:text-lg style-sera:font-semibold style-sera:tracking-wider style-sera:uppercase">
          {copyText("Designing with rhythm and hierarchy.")} </p>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {copyText("A strong body style keeps long-form content readable and balances the visual weight of headings.")} </p>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {copyText("Thoughtful spacing and cadence help paragraphs scan quickly without feeling dense.")} </p>
      </CardContent>
      <CardFooter>
        <Dialog>
          <DialogTrigger
            render={<Button variant="outline" className="w-full" />}
          >
            {copyText("Share Feedback")} </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{copyText("Share Feedback")}</DialogTitle>
              <DialogDescription>
                {copyText("Let us know how we can improve your experience.")} </DialogDescription>
            </DialogHeader>
            <FieldGroup>
              <div className="grid grid-cols-2 gap-3">
                <Field>
                  <FieldLabel htmlFor="feedback-name">{copyText("Name")}</FieldLabel>
                  <Input id="feedback-name" placeholder={copyText("Your name")} />
                </Field>
                <Field>
                  <FieldLabel htmlFor="feedback-email">{copyText("Email")}</FieldLabel>
                  <Input
                    id="feedback-email"
                    type="email"
                    placeholder="you@example.com"
                  />
                </Field>
              </div>
              <Field>
                <FieldLabel htmlFor="feedback-category">{copyText("Category")}</FieldLabel>
                <Select
                  items={[
                    { label: copyText("General"), value: "general" },
                    { label: copyText("Bug Report"), value: "bug" },
                    { label: copyText("Feature Request"), value: "feature" },
                    { label: copyText("Improvement"), value: "improvement" },
                  ]}
                  defaultValue="general"
                >
                  <SelectTrigger id="feedback-category" className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectItem value="general">{copyText("General")}</SelectItem>
                      <SelectItem value="bug">{copyText("Bug Report")}</SelectItem>
                      <SelectItem value="feature">{copyText("Feature Request")}</SelectItem>
                      <SelectItem value="improvement">{copyText("Improvement")}</SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </Field>
              <Field>
                <FieldLabel htmlFor="feedback-message">{copyText("Message")}</FieldLabel>
                <Textarea
                  id="feedback-message"
                  placeholder={copyText("Tell us what's on your mind...")}
                  className="min-h-24 resize-none"
                />
              </Field>
            </FieldGroup>
            <DialogFooter>
              <DialogClose render={<Button variant="outline" />}>
                {copyText("Cancel")} </DialogClose>
              <Button>{copyText("Submit")}</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </CardFooter>
    </Card>
  )
}
