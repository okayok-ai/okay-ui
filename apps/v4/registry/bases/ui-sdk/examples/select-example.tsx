"use client"

import { fillMessage } from "@/lib/i18n/messages"
import { useTranslations } from "@/lib/i18n/use-translations"

import * as React from "react"

import {
  Example,
  ExampleWrapper,
} from "@/registry/bases/ui-sdk/components/example"
import { Button } from "@/registry/bases/ui-sdk/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/registry/bases/ui-sdk/ui/dialog"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@/registry/bases/ui-sdk/ui/select"
import { IconPlaceholder } from "@/app/(create)/components/icon-placeholder"

export default function SelectExample() {
  return (
    <ExampleWrapper>
      <SelectBasic />
      <SelectSides />
      <SelectWithIcons />
      <SelectWithGroups />
      <SelectLargeList />
      <SelectMultiple />
      <SelectSizes />
      <SelectWithButton />
      <SelectItemAligned />
      <SelectDisabled />
      <SelectInDialog />
    </ExampleWrapper>
  )
}

function SelectBasic() {
  const { t } = useTranslations()
  const items = [
    { label: t("examples.select.aFruit"), value: null },
    { label: t("homeCards.apple"), value: "apple" },
    { label: t("homeCards.banana"), value: "banana" },
    { label: t("examples.shared.blueberry"), value: "blueberry" },
    { label: t("examples.select.grapes"), value: "grapes" },
    { label: t("examples.select.pineapple"), value: "pineapple" },
  ]
  return (
    <Example title={t("visitor.basic")}>
      <Select items={items}>
        <SelectTrigger>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            {items.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </Example>
  )
}

function SelectSides() {
  const { t } = useTranslations()

  const items = [
    { label: t("ui.select"), value: null },
    { label: t("homeCards.apple"), value: "apple" },
    { label: t("homeCards.banana"), value: "banana" },
    { label: t("examples.shared.blueberry"), value: "blueberry" },
  ]
  return (
    <Example title={t("examples.section.s003")} containerClassName="col-span-2">
      <div className="flex flex-wrap justify-center gap-2">
        {(["start", "left", "top", "bottom", "right", "end"] as const).map(
          (side) => (
            <Select key={side} items={items}>
              <SelectTrigger className="w-28 capitalize">
                <SelectValue placeholder={side.replace("-", " ")} />
              </SelectTrigger>
              <SelectContent side={side} alignItemWithTrigger={false}>
                <SelectGroup>
                  {items.map((item) => (
                    <SelectItem key={item.value} value={item.value}>
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          )
        )}
      </div>
    </Example>
  )
}

function SelectWithIcons() {
  const { t } = useTranslations()

  const items = [
    { label: t("examples.chart.line"), value: "line" },
    { label: t("charts.kind.bar"), value: "bar" },
    { label: t("charts.kind.pie"), value: "pie" },
  ]
  const icons: Record<string, React.ReactNode> = {
    line: (
      <IconPlaceholder
        lucide="ChartLineIcon"
        tabler="IconChartLine"
        hugeicons="Chart03Icon"
        phosphor="ChartLineIcon"
        remixicon="RiLineChartLine"
      />
    ),
    bar: (
      <IconPlaceholder
        lucide="ChartBarIcon"
        tabler="IconChartBar"
        hugeicons="Chart03Icon"
        phosphor="ChartBarIcon"
        remixicon="RiBarChartLine"
      />
    ),
    pie: (
      <IconPlaceholder
        lucide="ChartPieIcon"
        tabler="IconChartPie"
        hugeicons="Chart03Icon"
        phosphor="ChartPieIcon"
        remixicon="RiPieChartLine"
      />
    ),
  }
  return (
    <Example title={t("examples.section.s001")}>
      <div className="flex flex-col gap-4">
        {(["sm", "default"] as const).map((size) => (
          <Select key={size} items={items} placeholder={t("examples.phrase.p001")}>
            <SelectTrigger size={size}>
              <SelectValue>
                {(state) =>
                  state.placeholder ? (
                    state.label || t("examples.phrase.p001")
                  ) : (
                    <>
                      {icons[state.value as string]}
                      {state.label}
                    </>
                  )
                }
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {items.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {icons[item.value]}
                    {item.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        ))}
      </div>
    </Example>
  )
}

function SelectWithGroups() {
  const { t } = useTranslations()
  const fruits = [
    { label: t("homeCards.apple"), value: "apple" },
    { label: t("homeCards.banana"), value: "banana" },
    { label: t("examples.shared.blueberry"), value: "blueberry" },
  ]
  const vegetables = [
    { label: t("examples.select.carrot"), value: "carrot" },
    { label: t("examples.select.broccoli"), value: "broccoli" },
    { label: t("examples.select.spinach"), value: "spinach" },
  ]
  const allItems = [
    { label: t("examples.select.aFruit"), value: null },
    ...fruits,
    ...vegetables,
  ]
  return (
    <Example title={t("examples.section.s046")}>
      <Select items={allItems}>
        <SelectTrigger>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>{t("examples.select.fruits")}</SelectLabel>
            {fruits.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectGroup>
          <SelectSeparator />
          <SelectGroup>
            <SelectLabel>{t("examples.select.vegetables")}</SelectLabel>
            {vegetables.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </Example>
  )
}

function SelectLargeList() {
  const { t } = useTranslations()

  const items = [
    { label: t("examples.aria.a060"), value: null },
    ...Array.from({ length: 100 }).map((_, i) => ({
      label: `Item ${i}`,
      value: `item-${i}`,
    })),
  ]
  return (
    <Example title={t("examples.section.s047")}>
      <Select items={items}>
        <SelectTrigger>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            {items.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </Example>
  )
}

function SelectSizes() {
  const { t } = useTranslations()

  const items = [
    { label: t("examples.select.aFruit"), value: null },
    { label: t("homeCards.apple"), value: "apple" },
    { label: t("homeCards.banana"), value: "banana" },
    { label: t("examples.shared.blueberry"), value: "blueberry" },
  ]
  return (
    <Example title={t("examples.section.s002")}>
      <div className="flex flex-col gap-4">
        <Select items={items}>
          <SelectTrigger size="sm">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {items.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
        <Select items={items}>
          <SelectTrigger size="default">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {items.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>
    </Example>
  )
}

function SelectWithButton() {
  const { t } = useTranslations()
  const items = [
    { label: t("examples.select.aFruit"), value: null },
    { label: t("homeCards.apple"), value: "apple" },
    { label: t("homeCards.banana"), value: "banana" },
    { label: t("examples.shared.blueberry"), value: "blueberry" },
  ]
  return (
    <Example title={t("examples.section.s028")}>
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-2">
          <Select items={items}>
            <SelectTrigger size="sm">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {items.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
          <Button variant="outline" size="sm">
            {t("examples.submit")}
          </Button>
        </div>
        <div className="flex items-center gap-2">
          <Select items={items}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {items.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
          <Button variant="outline">{t("examples.submit")}</Button>
        </div>
      </div>
    </Example>
  )
}

function SelectItemAligned() {
  const { t } = useTranslations()

  const items = [
    { label: t("examples.select.aFruit"), value: null },
    { label: t("homeCards.apple"), value: "apple" },
    { label: t("homeCards.banana"), value: "banana" },
    { label: t("examples.shared.blueberry"), value: "blueberry" },
    { label: t("examples.select.grapes"), value: "grapes", disabled: true },
    { label: t("examples.select.pineapple"), value: "pineapple" },
  ]
  return (
    <Example title={t("examples.heading.h156")}>
      <Select items={items}>
        <SelectTrigger>
          <SelectValue />
        </SelectTrigger>
        <SelectContent alignItemWithTrigger={true}>
          <SelectGroup>
            {items.map((item) => (
              <SelectItem
                key={item.value}
                value={item.value}
                disabled={item.disabled}
              >
                {item.label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </Example>
  )
}

function SelectDisabled() {
  const { t } = useTranslations()
  const items = [
    { label: t("examples.select.aFruit"), value: null },
    { label: t("homeCards.apple"), value: "apple" },
    { label: t("homeCards.banana"), value: "banana" },
    { label: t("examples.shared.blueberry"), value: "blueberry" },
    { label: t("examples.select.grapes"), value: "grapes", disabled: true },
    { label: t("examples.select.pineapple"), value: "pineapple" },
  ]
  return (
    <Example title={t("examples.disabled")}>
      <Select items={items} disabled>
        <SelectTrigger>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            {items.map((item) => (
              <SelectItem
                key={item.value}
                value={item.value}
                disabled={item.disabled}
              >
                {item.label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </Example>
  )
}

const plans = [
  {
    name: "Starter",
    description: "Perfect for individuals getting started.",
  },
  {
    name: "Professional",
    description: "Ideal for growing teams and businesses.",
  },
  {
    name: "Enterprise",
    description: "Advanced features for large organizations.",
  },
]

function SelectMultiple() {
  const { t } = useTranslations()

  const items = [
    { label: t("homeCards.apple"), value: "apple" },
    { label: t("homeCards.banana"), value: "banana" },
    { label: t("examples.shared.blueberry"), value: "blueberry" },
    { label: t("examples.select.grapes"), value: "grapes" },
    { label: t("examples.select.pineapple"), value: "pineapple" },
    { label: t("examples.select.strawberry"), value: "strawberry" },
    { label: t("examples.select.watermelon"), value: "watermelon" },
  ]
  return (
    <Example title={t("examples.heading.h158")}>
      <Select items={items} multiple defaultValue={[]}>
        <SelectTrigger className="w-72">
          <SelectValue>
            {({ value }) => {
              const values = value as string[]
              if (values.length === 0) {
                return t("examples.select.selectFruits")
              }
              if (values.length === 1) {
                return items.find((item) => item.value === values[0])?.label
              }
              return fillMessage(t("examples.select.fruitsSelected"), {
                count: values.length,
              })
            }}
          </SelectValue>
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            {items.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </Example>
  )
}

function SelectInDialog() {
  const { t } = useTranslations()
  const items = [
    { label: t("examples.select.aFruit"), value: null },
    { label: t("homeCards.apple"), value: "apple" },
    { label: t("homeCards.banana"), value: "banana" },
    { label: t("examples.shared.blueberry"), value: "blueberry" },
    { label: t("examples.select.grapes"), value: "grapes" },
    { label: t("examples.select.pineapple"), value: "pineapple" },
  ]
  return (
    <Example title={t("examples.section.s004")}>
      <Dialog>
        <DialogTrigger render={<Button variant="outline" />}>
          {t("examples.openDialog")}
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t("examples.more.m008")}</DialogTitle>
            <DialogDescription>
              {t("examples.phrase.p006")}
            </DialogDescription>
          </DialogHeader>
          <Select items={items}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {items.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </DialogContent>
      </Dialog>
    </Example>
  )
}
