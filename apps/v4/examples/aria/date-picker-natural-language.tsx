"use client"

import * as React from "react"
import {
  fromDate,
  getLocalTimeZone,
  toCalendarDate,
  type CalendarDate,
} from "@internationalized/date"
import { en, zh } from "chrono-node"
import { CalendarIcon } from "lucide-react"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Calendar } from "@/styles/aria-nova/ui/calendar"
import { Field, FieldLabel } from "@/styles/aria-nova/ui/field"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/styles/aria-nova/ui/input-group"
import { Popover, PopoverTrigger } from "@/styles/aria-nova/ui/popover"

type NaturalLanguageParser = {
  parseDate: (text: string) => Date | null
}

function parseDate(value: string, parser: NaturalLanguageParser) {
  const date = parser.parseDate(value)
  return date ? toCalendarDate(fromDate(date, getLocalTimeZone())) : undefined
}

function formatDate(calendarDate: CalendarDate | undefined) {
  if (!calendarDate) {
    return ""
  }

  const date = calendarDate?.toDate(getLocalTimeZone())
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
  const [date, setDate] = React.useState<CalendarDate | undefined>(
    parseDate(seed, parser)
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
            const date = parseDate(e.target.value, parser)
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
          <PopoverTrigger isOpen={open} onOpenChange={setOpen}>
            <InputGroupButton
              id="date-picker"
              variant="ghost"
              size="icon-xs"
              aria-label={t("examples.datePicker.selectDate")}
            >
              <CalendarIcon />
              <span className="sr-only">
                {t("examples.datePicker.selectDate")}
              </span>
            </InputGroupButton>
            <Popover
              className="w-auto overflow-hidden p-0"
              placement="bottom end"
              offset={8}
            >
              <Calendar
                value={date}
                captionLayout="dropdown"
                onChange={(date) => {
                  setDate(date)
                  setValue(formatDate(date))
                  setOpen(false)
                }}
              />
            </Popover>
          </PopoverTrigger>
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
