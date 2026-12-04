"use client"

import * as React from "react"
import { en, zh } from "chrono-node"
import { CalendarIcon } from "lucide-react"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Calendar } from "@/styles/base-nova/ui/calendar"
import { Field, FieldLabel } from "@/styles/base-nova/ui/field"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/styles/base-nova/ui/input-group"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/styles/base-nova/ui/popover"

function formatDate(date: Date | undefined) {
  if (!date) {
    return ""
  }

  return date.toLocaleDateString("en-US", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  })
}

export function DatePickerNaturalLanguage() {
  const { locale } = useTranslations()

  return <DatePickerNaturalLanguageContent key={locale} />
}

function DatePickerNaturalLanguageContent() {
  const { locale, t } = useTranslations()
  const parser = locale === "zh" ? zh : en
  const seed = t("examples.datePicker.in2Days")
  const [open, setOpen] = React.useState(false)
  const [value, setValue] = React.useState(seed)
  const [date, setDate] = React.useState<Date | undefined>(
    parser.parseDate(seed) || undefined
  )
  const [publishedOnBefore, publishedOnAfter] = t(
    "examples.datePicker.yourPostWillBePublishedOn"
  ).split("{date}")

  return (
    <Field className="mx-auto max-w-xs">
      <FieldLabel htmlFor="date-optional">
        {t("examples.datePicker.scheduleDate")}
      </FieldLabel>
      <InputGroup>
        <InputGroupInput
          id="date-optional"
          value={value}
          placeholder={t("examples.datePicker.tomorrowOrNextWeek")}
          onChange={(e) => {
            setValue(e.target.value)
            const date = parser.parseDate(e.target.value)
            if (date) {
              setDate(date)
            }
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") {
              e.preventDefault()
              setOpen(true)
            }
          }}
        />
        <InputGroupAddon align="inline-end">
          <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger
              render={
                <InputGroupButton
                  id="date-picker"
                  variant="ghost"
                  size="icon-xs"
                  aria-label={t("examples.datePicker.selectDate")}
                />
              }
            >
              <CalendarIcon />
              <span className="sr-only">
                {t("examples.datePicker.selectDate")}
              </span>
            </PopoverTrigger>
            <PopoverContent
              className="w-auto overflow-hidden p-0"
              align="end"
              sideOffset={8}
            >
              <Calendar
                mode="single"
                selected={date}
                captionLayout="dropdown"
                defaultMonth={date}
                onSelect={(date) => {
                  setDate(date)
                  setValue(formatDate(date))
                  setOpen(false)
                }}
              />
            </PopoverContent>
          </Popover>
        </InputGroupAddon>
      </InputGroup>
      <div className="px-1 text-sm text-muted-foreground">
        {publishedOnBefore}
        <span className="font-medium">{formatDate(date)}</span>
        {publishedOnAfter}
      </div>
    </Field>
  )
}
