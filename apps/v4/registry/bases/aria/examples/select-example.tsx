"use client"

import { fillMessage } from "@/lib/i18n/messages"
import { useCopy } from "@/lib/i18n/use-copy"
import { useTranslations } from "@/lib/i18n/use-translations"

import { useMemo } from "react"
import { Autocomplete, useFilter } from "react-aria-components"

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
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/registry/bases/aria/ui/field"
import { Input } from "@/registry/bases/aria/ui/input"
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemTitle,
} from "@/registry/bases/aria/ui/item"
import {
  NativeSelect,
  NativeSelectOption,
} from "@/registry/bases/aria/ui/native-select"
import {
  Select,
  SelectContent,
  SelectEmpty,
  SelectGroup,
  SelectInput,
  SelectItem,
  SelectLabel,
  SelectList,
  SelectPopover,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@/registry/bases/aria/ui/select"
import { IconPlaceholder } from "@/app/(create)/components/icon-placeholder"

export default function SelectExample() {
  return (
    <ExampleWrapper>
      <SelectBasic />
      <SelectAutocomplete />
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
    { label: t("homeCards.apple"), value: "apple" },
    { label: t("homeCards.banana"), value: "banana" },
    { label: t("examples.shared.blueberry"), value: "blueberry" },
    { label: t("examples.select.grapes"), value: "grapes" },
    { label: t("examples.select.pineapple"), value: "pineapple" },
  ]
  return (
    <Example title={t("visitor.basic")}>
      <Select aria-label={t("examples.select.fruits")} placeholder={t("examples.select.aFruit")}>
        <SelectTrigger>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            {items.map((item) => (
              <SelectItem key={item.value} id={item.value}>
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
    { label: t("homeCards.apple"), value: "apple" },
    { label: t("homeCards.banana"), value: "banana" },
    { label: t("examples.shared.blueberry"), value: "blueberry" },
  ]
  return (
    <Example title={t("examples.section.s003")} containerClassName="col-span-2">
      <div className="flex flex-wrap justify-center gap-2">
        {(["start", "left", "top", "bottom", "right", "end"] as const).map(
          (placement) => (
            <Select key={placement} aria-label={t("examples.select.fruits")} placeholder={t("ui.select")}>
              <SelectTrigger className="w-28 capitalize">
                <SelectValue />
              </SelectTrigger>
              <SelectContent placement={placement}>
                <SelectGroup>
                  {items.map((item) => (
                    <SelectItem key={item.value} id={item.value}>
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
        <Select aria-label={t("examples.phrase.p001")}>
          <SelectTrigger size="sm">
            <SelectValue>
              {({ isPlaceholder, defaultChildren }) =>
                isPlaceholder ? (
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
                ) : (
                  defaultChildren
                )
              }
            </SelectValue>
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {items.map((item) => (
                <SelectItem key={item.value} id={item.value}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
        <Select aria-label={t("examples.phrase.p001")}>
          <SelectTrigger size="default">
            <SelectValue>
              {({ isPlaceholder, defaultChildren }) =>
                isPlaceholder ? (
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
                ) : (
                  defaultChildren
                )
              }
            </SelectValue>
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {items.map((item) => (
                <SelectItem key={item.value} id={item.value}>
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
  return (
    <Example title={t("examples.section.s046")}>
      <Select aria-label={t("examples.aria.a055")}>
        <SelectTrigger>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>{t("examples.select.fruits")}</SelectLabel>
            {fruits.map((item) => (
              <SelectItem key={item.value} id={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectGroup>
          <SelectSeparator />
          <SelectGroup>
            <SelectLabel>{t("examples.select.vegetables")}</SelectLabel>
            {vegetables.map((item) => (
              <SelectItem key={item.value} id={item.value}>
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
  const items = Array.from({ length: 100 }).map((_, i) => ({
    label: `Item ${i}`,
    value: `item-${i}`,
  }))
  return (
    <Example title={t("examples.section.s047")}>
      <Select aria-label={t("examples.collapsible.items")}>
        <SelectTrigger>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            {items.map((item) => (
              <SelectItem key={item.value} id={item.value}>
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
    { label: t("homeCards.apple"), value: "apple" },
    { label: t("homeCards.banana"), value: "banana" },
    { label: t("examples.shared.blueberry"), value: "blueberry" },
  ]
  return (
    <Example title={t("examples.section.s002")}>
      <div className="flex flex-col gap-4">
        <Select aria-label={t("examples.select.fruits")} placeholder={t("examples.select.aFruit")}>
          <SelectTrigger size="sm">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {items.map((item) => (
                <SelectItem key={item.value} id={item.value}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
        <Select aria-label={t("examples.select.fruits")}>
          <SelectTrigger size="default">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {items.map((item) => (
                <SelectItem key={item.value} id={item.value}>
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
    { label: t("homeCards.apple"), value: "apple" },
    { label: t("homeCards.banana"), value: "banana" },
    { label: t("examples.shared.blueberry"), value: "blueberry" },
  ]
  return (
    <Example title={t("examples.section.s028")}>
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-2">
          <Select aria-label={t("examples.select.fruits")} placeholder={t("examples.select.aFruit")}>
            <SelectTrigger size="sm">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {items.map((item) => (
                  <SelectItem key={item.value} id={item.value}>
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
          <Select aria-label={t("examples.select.fruits")}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {items.map((item) => (
                  <SelectItem key={item.value} id={item.value}>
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
    { label: t("homeCards.apple"), value: "apple" },
    { label: t("homeCards.banana"), value: "banana" },
    { label: t("examples.shared.blueberry"), value: "blueberry" },
    { label: t("examples.select.grapes"), value: "grapes", disabled: true },
    { label: t("examples.select.pineapple"), value: "pineapple" },
  ]
  return (
    <Example title={t("examples.heading.h156")}>
      <Select aria-label={t("examples.select.fruits")} placeholder={t("examples.select.aFruit")}>
        <SelectTrigger>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            {items.map((item) => (
              <SelectItem
                key={item.value}
                id={item.value}
                isDisabled={item.disabled}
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
        <Select aria-label={t("examples.select.fruits")} placeholder={t("examples.select.aFruit")}>
          <SelectTrigger id="select-fruit">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {items.map((item) => (
                <SelectItem key={item.value} id={item.value}>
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
    { label: t("homeCards.apple"), value: "apple" },
    { label: t("homeCards.banana"), value: "banana" },
    { label: t("examples.shared.blueberry"), value: "blueberry" },
    { label: t("examples.select.grapes"), value: "grapes" },
    { label: t("examples.select.pineapple"), value: "pineapple" },
  ]
  return (
    <Example title={t("examples.inputGroup.invalid")}>
      <div className="flex flex-col gap-4">
        <Select aria-label={t("examples.select.fruits")} placeholder={t("examples.select.aFruit")} isInvalid>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {items.map((item) => (
                <SelectItem key={item.value} id={item.value}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
        <Field data-invalid>
          <FieldLabel htmlFor="select-fruit-invalid">{t("examples.item.favoriteFruit")}</FieldLabel>
          <Select aria-label={t("examples.select.fruits")} isInvalid>
            <SelectTrigger id="select-fruit-invalid">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {items.map((item) => (
                  <SelectItem key={item.value} id={item.value}>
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
    { label: t("visitor.all"), value: "all" },
    { label: t("examples.filter.active"), value: "active" },
    { label: t("examples.option.inactive"), value: "inactive" },
  ]
  return (
    <Example title={t("examples.heading.h157")}>
      <div className="flex items-center gap-2">
        <Input placeholder={t("command.search")} className="flex-1" />
        <Select aria-label={t("examples.filter")} placeholder={t("examples.filter")}>
          <SelectTrigger className="w-[140px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {items.map((item) => (
                <SelectItem key={item.value} id={item.value}>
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
    { label: t("homeCards.apple"), value: "apple" },
    { label: t("homeCards.banana"), value: "banana" },
    { label: t("examples.shared.blueberry"), value: "blueberry" },
    { label: t("examples.select.grapes"), value: "grapes", disabled: true },
    { label: t("examples.select.pineapple"), value: "pineapple" },
  ]
  return (
    <Example title={t("examples.disabled")}>
      <Select aria-label={t("examples.select.fruits")} placeholder={t("examples.select.aFruit")} isDisabled>
        <SelectTrigger>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            {items.map((item) => (
              <SelectItem
                key={item.value}
                id={item.value}
                isDisabled={item.disabled}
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
      <Select aria-label={t("examples.subscriptionPlan")} defaultValue={plans[0].name}>
        <SelectTrigger className="h-auto! w-72">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            {plans.map((plan) => (
              <SelectItem key={plan.name} id={plan.name} textValue={plan.name}>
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
      <Select selectionMode="multiple" aria-label={t("examples.select.fruits")}>
        <SelectTrigger className="w-72">
          <SelectValue<(typeof items)[0]>>
            {({ selectedItems }) =>
              selectedItems.length === 0
                ? t("examples.select.selectFruits")
                : selectedItems.length === 1
                  ? (selectedItems[0]?.label ?? "")
                  : fillMessage(t("examples.select.fruitsSelected"), {
                      count: selectedItems.length,
                    })
            }
          </SelectValue>
        </SelectTrigger>
        <SelectContent>
          <SelectGroup items={items}>
            {(item) => <SelectItem id={item.value}>{item.label}</SelectItem>}
          </SelectGroup>
        </SelectContent>
      </Select>
    </Example>
  )
}

function SelectInDialog() {
  const { t } = useTranslations()
  const items = [
    { label: t("homeCards.apple"), value: "apple" },
    { label: t("homeCards.banana"), value: "banana" },
    { label: t("examples.shared.blueberry"), value: "blueberry" },
    { label: t("examples.select.grapes"), value: "grapes" },
    { label: t("examples.select.pineapple"), value: "pineapple" },
  ]
  return (
    <Example title={t("examples.section.s004")}>
      <DialogTrigger>
        <Button variant="outline">{t("examples.openDialog")}</Button>
        <Dialog>
          <DialogHeader>
            <DialogTitle>{t("examples.more.m008")}</DialogTitle>
            <DialogDescription>
              {t("examples.phrase.p006")}
            </DialogDescription>
          </DialogHeader>
          <Select aria-label={t("examples.select.fruits")} placeholder={t("examples.select.aFruit")}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {items.map((item) => (
                  <SelectItem key={item.value} id={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </Dialog>
      </DialogTrigger>
    </Example>
  )
}

const countries = [
  {
    code: "ar",
    value: "argentina",
    label: "Argentina",
    continent: "South America",
  },
  { code: "au", value: "australia", label: "Australia", continent: "Oceania" },
  { code: "br", value: "brazil", label: "Brazil", continent: "South America" },
  { code: "ca", value: "canada", label: "Canada", continent: "North America" },
  { code: "cn", value: "china", label: "China", continent: "Asia" },
  {
    code: "co",
    value: "colombia",
    label: "Colombia",
    continent: "South America",
  },
  { code: "eg", value: "egypt", label: "Egypt", continent: "Africa" },
  { code: "fr", value: "france", label: "France", continent: "Europe" },
  { code: "de", value: "germany", label: "Germany", continent: "Europe" },
  { code: "it", value: "italy", label: "Italy", continent: "Europe" },
  { code: "jp", value: "japan", label: "Japan", continent: "Asia" },
  { code: "ke", value: "kenya", label: "Kenya", continent: "Africa" },
  { code: "mx", value: "mexico", label: "Mexico", continent: "North America" },
  {
    code: "nz",
    value: "new-zealand",
    label: "New Zealand",
    continent: "Oceania",
  },
  { code: "ng", value: "nigeria", label: "Nigeria", continent: "Africa" },
  {
    code: "za",
    value: "south-africa",
    label: "South Africa",
    continent: "Africa",
  },
  { code: "kr", value: "south-korea", label: "South Korea", continent: "Asia" },
  {
    code: "gb",
    value: "united-kingdom",
    label: "United Kingdom",
    continent: "Europe",
  },
  {
    code: "us",
    value: "united-states",
    label: "United States",
    continent: "North America",
  },
]

function SelectAutocomplete() {
  const { locale, t } = useTranslations()
  const copyText = useCopy()
  const countryItems = useMemo(
    () => localizedCountries(copyText),
    [locale],
  )
  const { contains } = useFilter({ sensitivity: "base" })

  return (
    <Example title={t("examples.heading.tail2")}>
      <Select placeholder={t("examples.select.country")}>
        <SelectTrigger className="w-full max-w-48">
          <SelectValue />
        </SelectTrigger>
        <Autocomplete filter={contains}>
          <SelectPopover>
            <SelectInput />
            <SelectList
              renderEmptyState={() => (
                <SelectEmpty>{t("create.noItems")}</SelectEmpty>
              )}
            >
              <SelectGroup items={countryItems}>
                {(item) => (
                  <SelectItem id={item.value}>{item.label}</SelectItem>
                )}
              </SelectGroup>
            </SelectList>
          </SelectPopover>
        </Autocomplete>
      </Select>
    </Example>
  )
}

/** 显示时把国家名和洲名换成当前语言。列表数据仍用英文名。 */
function localizedCountries(copyText: (text: string) => string) {
  return countries.map((country) => ({
    ...country,
    label: copyText(country.label),
    continent: country.continent
      ? copyText(country.continent)
      : country.continent,
  }))
}
