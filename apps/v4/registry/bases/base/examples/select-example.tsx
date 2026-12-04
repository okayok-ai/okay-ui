"use client"

import { fillMessage } from "@/lib/i18n/messages"
import { useTranslations } from "@/lib/i18n/use-translations"

import {
  Example,
  ExampleWrapper,
} from "@/registry/bases/base/components/example"
import { Button } from "@/registry/bases/base/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/registry/bases/base/ui/dialog"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/registry/bases/base/ui/field"
import { Input } from "@/registry/bases/base/ui/input"
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemTitle,
} from "@/registry/bases/base/ui/item"
import {
  NativeSelect,
  NativeSelectOption,
} from "@/registry/bases/base/ui/native-select"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@/registry/bases/base/ui/select"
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
      <SelectPlan />
      <SelectWithButton />
      <SelectItemAligned />
      <SelectWithField />
      <SelectInvalid />
      <SelectInline />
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
        {(
          [
            "inline-start",
            "left",
            "top",
            "bottom",
            "right",
            "inline-end",
          ] as const
        ).map((side) => (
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
        ))}
      </div>
    </Example>
  )
}

function SelectWithIcons() {
  const { t } = useTranslations()

  const items = [
    {
      label: (
        <>
          <IconPlaceholder
            lucide="ChartLineIcon"
            tabler="IconChartLine"
            hugeicons="Chart03Icon"
            phosphor="ChartLineIcon"
            remixicon="RiLineChartLine"
          />
          {t("examples.phrase.p001")}
        </>
      ),
      value: null,
    },
    {
      label: (
        <>
          <IconPlaceholder
            lucide="ChartLineIcon"
            tabler="IconChartLine"
            hugeicons="Chart03Icon"
            phosphor="ChartLineIcon"
            remixicon="RiLineChartLine"
          />
          {t("examples.chart.line")}
        </>
      ),
      value: "line",
    },
    {
      label: (
        <>
          <IconPlaceholder
            lucide="ChartBarIcon"
            tabler="IconChartBar"
            hugeicons="Chart03Icon"
            phosphor="ChartBarIcon"
            remixicon="RiBarChartLine"
          />
          {t("charts.kind.bar")}
        </>
      ),
      value: "bar",
    },
    {
      label: (
        <>
          <IconPlaceholder
            lucide="ChartPieIcon"
            tabler="IconChartPie"
            hugeicons="Chart03Icon"
            phosphor="ChartPieIcon"
            remixicon="RiPieChartLine"
          />
          {t("charts.kind.pie")}
        </>
      ),
      value: "pie",
    },
  ]
  return (
    <Example title={t("examples.section.s001")}>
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

function SelectWithField() {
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
    <Example title={t("examples.section.s031")}>
      <Field>
        <FieldLabel htmlFor="select-fruit">{t("examples.item.favoriteFruit")}</FieldLabel>
        <Select items={items}>
          <SelectTrigger id="select-fruit">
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
        <FieldDescription>
          {t("examples.phrase.p059")}
        </FieldDescription>
      </Field>
    </Example>
  )
}

function SelectInvalid() {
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
    <Example title={t("examples.inputGroup.invalid")}>
      <div className="flex flex-col gap-4">
        <Select items={items}>
          <SelectTrigger aria-invalid="true">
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
        <Field data-invalid>
          <FieldLabel htmlFor="select-fruit-invalid">{t("examples.item.favoriteFruit")}</FieldLabel>
          <Select items={items}>
            <SelectTrigger id="select-fruit-invalid" aria-invalid>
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
          <FieldError errors={[{ message: t("examples.field.invalidFruit") }]} />
        </Field>
      </div>
    </Example>
  )
}

function SelectInline() {
  const { t } = useTranslations()
  const items = [
    { label: t("examples.filter"), value: null },
    { label: t("visitor.all"), value: "all" },
    { label: t("examples.filter.active"), value: "active" },
    { label: t("examples.option.inactive"), value: "inactive" },
  ]
  return (
    <Example title={t("examples.heading.h157")}>
      <div className="flex items-center gap-2">
        <Input placeholder={t("command.search")} className="flex-1" />
        <Select items={items}>
          <SelectTrigger className="w-[140px]">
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
        <NativeSelect className="w-[140px]">
          <NativeSelectOption value="">{t("examples.more.m093")}</NativeSelectOption>
          <NativeSelectOption value="name">{t("examples.name")}</NativeSelectOption>
          <NativeSelectOption value="date">{t("examples.shared.date")}</NativeSelectOption>
          <NativeSelectOption value="status">{t("examples.status")}</NativeSelectOption>
        </NativeSelect>
      </div>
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
    nameKey: "examples.plan.starter",
    descriptionKey: "examples.plan.starterDescription",
  },
  {
    name: "Professional",
    nameKey: "examples.plan.professional",
    descriptionKey: "examples.plan.professionalDescription",
  },
  {
    name: "Enterprise",
    nameKey: "examples.plan.enterprise",
    descriptionKey: "examples.plan.enterpriseDescription",
  },
]

function SelectPlan() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.subscriptionPlan")}>
      <Select
        defaultValue={plans[0]}
        itemToStringValue={(plan: (typeof plans)[number]) => t(plan.nameKey)}
      >
        <SelectTrigger className="h-auto! w-72">
          <SelectValue>
            {(value: (typeof plans)[number]) => <SelectPlanItem plan={value} />}
          </SelectValue>
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            {plans.map((plan) => (
              <SelectItem key={plan.name} value={plan}>
                <SelectPlanItem plan={plan} />
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </Example>
  )
}

function SelectPlanItem({ plan }: { plan: (typeof plans)[number] }) {
  const { t } = useTranslations()
  return (
    <Item size="xs" className="w-full p-0">
      <ItemContent className="gap-0 normal-case">
        <ItemTitle className="font-sans">{t(plan.nameKey)}</ItemTitle>
        <ItemDescription className="text-xs font-normal tracking-normal">
          {t(plan.descriptionKey)}
        </ItemDescription>
      </ItemContent>
    </Item>
  )
}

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
            {(value: string[]) => {
              if (value.length === 0) {
                return t("examples.select.selectFruits")
              }
              if (value.length === 1) {
                return items.find((item) => item.value === value[0])?.label
              }
              return fillMessage(t("examples.select.fruitsSelected"), {
                count: value.length,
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
