"use client"

import { useTranslations } from "@/lib/i18n/use-translations"

import * as React from "react"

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
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/registry/bases/radix/ui/field"
import { Input } from "@/registry/bases/radix/ui/input"
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemTitle,
} from "@/registry/bases/radix/ui/item"
import {
  NativeSelect,
  NativeSelectOption,
} from "@/registry/bases/radix/ui/native-select"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@/registry/bases/radix/ui/select"
import { IconPlaceholder } from "@/app/(create)/components/icon-placeholder"

export default function SelectExample() {
  return (
    <ExampleWrapper>
      <SelectBasic />
      <SelectWithIcons />
      <SelectWithGroups />
      <SelectLargeList />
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
  return (
    <Example title={t("visitor.basic")}>
      <Select>
        <SelectTrigger>
          <SelectValue placeholder={t("examples.select.aFruit")} />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectItem value="apple">{t("homeCards.apple")}</SelectItem>
            <SelectItem value="banana">{t("homeCards.banana")}</SelectItem>
            <SelectItem value="blueberry">{t("examples.shared.blueberry")}</SelectItem>
            <SelectItem value="grapes" disabled>
              {t("examples.select.grapes")}
            </SelectItem>
            <SelectItem value="pineapple">{t("examples.select.pineapple")}</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
    </Example>
  )
}

function SelectWithIcons() {
  const { t } = useTranslations()

  return (
    <Example title={t("examples.section.s001")}>
      <div className="flex flex-col gap-4">
        <Select>
          <SelectTrigger size="sm">
            <SelectValue
              placeholder={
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
              }
            />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectItem value="line">
                <IconPlaceholder
                  lucide="ChartLineIcon"
                  tabler="IconChartLine"
                  hugeicons="Chart03Icon"
                  phosphor="ChartBarIcon"
                  remixicon="RiBarChartLine"
                />
                {t("examples.chart.line")}
              </SelectItem>
              <SelectItem value="bar">
                <IconPlaceholder
                  lucide="ChartBarIcon"
                  tabler="IconChartBar"
                  hugeicons="Chart03Icon"
                  phosphor="ChartBarIcon"
                  remixicon="RiBarChartLine"
                />
                {t("charts.kind.bar")}
              </SelectItem>
              <SelectItem value="pie">
                <IconPlaceholder
                  lucide="ChartPieIcon"
                  tabler="IconChartPie"
                  hugeicons="Chart03Icon"
                  phosphor="ChartPieIcon"
                  remixicon="RiPieChartLine"
                />
                {t("charts.kind.pie")}
              </SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
        <Select>
          <SelectTrigger size="default">
            <SelectValue
              placeholder={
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
              }
            />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectItem value="line">
                <IconPlaceholder
                  lucide="ChartLineIcon"
                  tabler="IconChartLine"
                  hugeicons="Chart03Icon"
                  phosphor="ChartLineIcon"
                  remixicon="RiLineChartLine"
                />
                {t("examples.chart.line")}
              </SelectItem>
              <SelectItem value="bar">
                <IconPlaceholder
                  lucide="ChartBarIcon"
                  tabler="IconChartBar"
                  hugeicons="Chart03Icon"
                  phosphor="ChartBarIcon"
                  remixicon="RiBarChartLine"
                />
                {t("charts.kind.bar")}
              </SelectItem>
              <SelectItem value="pie">
                <IconPlaceholder
                  lucide="ChartPieIcon"
                  tabler="IconChartPie"
                  hugeicons="Chart03Icon"
                  phosphor="ChartPieIcon"
                  remixicon="RiPieChartLine"
                />
                {t("charts.kind.pie")}
              </SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>
    </Example>
  )
}

function SelectWithGroups() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.section.s046")}>
      <Select>
        <SelectTrigger>
          <SelectValue placeholder={t("examples.select.aFruit")} />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>{t("examples.select.fruits")}</SelectLabel>
            <SelectItem value="apple">{t("homeCards.apple")}</SelectItem>
            <SelectItem value="banana">{t("homeCards.banana")}</SelectItem>
            <SelectItem value="blueberry">{t("examples.shared.blueberry")}</SelectItem>
          </SelectGroup>
          <SelectSeparator />
          <SelectGroup>
            <SelectLabel>{t("examples.select.vegetables")}</SelectLabel>
            <SelectItem value="carrot">{t("examples.select.carrot")}</SelectItem>
            <SelectItem value="broccoli">{t("examples.select.broccoli")}</SelectItem>
            <SelectItem value="spinach">{t("examples.select.spinach")}</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
    </Example>
  )
}

function SelectLargeList() {
  const { t } = useTranslations()

  return (
    <Example title={t("examples.section.s047")}>
      <Select>
        <SelectTrigger>
          <SelectValue placeholder={t("examples.aria.a060")} />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            {Array.from({ length: 100 }).map((_, i) => (
              <SelectItem key={i} value={`item-${i}`}>
                Item {i}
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
  return (
    <Example title={t("examples.section.s002")}>
      <div className="flex flex-col gap-4">
        <Select>
          <SelectTrigger size="sm">
            <SelectValue placeholder={t("examples.aria.a062")} />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectItem value="apple">{t("homeCards.apple")}</SelectItem>
              <SelectItem value="banana">{t("homeCards.banana")}</SelectItem>
              <SelectItem value="blueberry">{t("examples.shared.blueberry")}</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
        <Select>
          <SelectTrigger size="default">
            <SelectValue placeholder={t("examples.aria.a053")} />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectItem value="apple">{t("homeCards.apple")}</SelectItem>
              <SelectItem value="banana">{t("homeCards.banana")}</SelectItem>
              <SelectItem value="blueberry">{t("examples.shared.blueberry")}</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>
    </Example>
  )
}

function SelectWithButton() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.section.s028")}>
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-2">
          <Select>
            <SelectTrigger size="sm">
              <SelectValue placeholder={t("examples.small")} />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectItem value="apple">{t("homeCards.apple")}</SelectItem>
                <SelectItem value="banana">{t("homeCards.banana")}</SelectItem>
                <SelectItem value="blueberry">{t("examples.shared.blueberry")}</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
          <Button variant="outline" size="sm">
            {t("examples.submit")}
          </Button>
        </div>
        <div className="flex items-center gap-2">
          <Select>
            <SelectTrigger>
              <SelectValue placeholder={t("create.default")} />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectItem value="apple">{t("homeCards.apple")}</SelectItem>
                <SelectItem value="banana">{t("homeCards.banana")}</SelectItem>
                <SelectItem value="blueberry">{t("examples.shared.blueberry")}</SelectItem>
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
  return (
    <Example title={t("examples.heading.tail6")}>
      <Select>
        <SelectTrigger>
          <SelectValue placeholder={t("examples.select.aFruit")} />
        </SelectTrigger>
        <SelectContent position="popper">
          <SelectGroup>
            <SelectItem value="apple">{t("homeCards.apple")}</SelectItem>
            <SelectItem value="banana">{t("homeCards.banana")}</SelectItem>
            <SelectItem value="blueberry">{t("examples.shared.blueberry")}</SelectItem>
            <SelectItem value="grapes" disabled>
              {t("examples.select.grapes")}
            </SelectItem>
            <SelectItem value="pineapple">{t("examples.select.pineapple")}</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
    </Example>
  )
}

function SelectWithField() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.section.s031")}>
      <Field>
        <FieldLabel htmlFor="select-fruit">{t("examples.item.favoriteFruit")}</FieldLabel>
        <Select>
          <SelectTrigger id="select-fruit">
            <SelectValue placeholder={t("examples.select.aFruit")} />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectItem value="apple">{t("homeCards.apple")}</SelectItem>
              <SelectItem value="banana">{t("homeCards.banana")}</SelectItem>
              <SelectItem value="blueberry">{t("examples.shared.blueberry")}</SelectItem>
              <SelectItem value="grapes">{t("examples.select.grapes")}</SelectItem>
              <SelectItem value="pineapple">{t("examples.select.pineapple")}</SelectItem>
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
  return (
    <Example title={t("examples.inputGroup.invalid")}>
      <div className="flex flex-col gap-4">
        <Select>
          <SelectTrigger aria-invalid="true">
            <SelectValue placeholder={t("examples.select.aFruit")} />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectItem value="apple">{t("homeCards.apple")}</SelectItem>
              <SelectItem value="banana">{t("homeCards.banana")}</SelectItem>
              <SelectItem value="blueberry">{t("examples.shared.blueberry")}</SelectItem>
              <SelectItem value="grapes">{t("examples.select.grapes")}</SelectItem>
              <SelectItem value="pineapple">{t("examples.select.pineapple")}</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
        <Field data-invalid>
          <FieldLabel htmlFor="select-fruit-invalid">{t("examples.item.favoriteFruit")}</FieldLabel>
          <Select>
            <SelectTrigger id="select-fruit-invalid" aria-invalid>
              <SelectValue placeholder={t("examples.select.aFruit")} />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectItem value="apple">{t("homeCards.apple")}</SelectItem>
                <SelectItem value="banana">{t("homeCards.banana")}</SelectItem>
                <SelectItem value="blueberry">{t("examples.shared.blueberry")}</SelectItem>
                <SelectItem value="grapes">{t("examples.select.grapes")}</SelectItem>
                <SelectItem value="pineapple">{t("examples.select.pineapple")}</SelectItem>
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
  return (
    <Example title={t("examples.heading.h157")}>
      <div className="flex items-center gap-2">
        <Input placeholder={t("command.search")} className="flex-1" />
        <Select>
          <SelectTrigger className="w-[140px]">
            <SelectValue placeholder={t("examples.filter")} />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectItem value="all">{t("visitor.all")}</SelectItem>
              <SelectItem value="active">{t("examples.status.s02")}</SelectItem>
              <SelectItem value="inactive">{t("examples.option.inactive")}</SelectItem>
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
  return (
    <Example title={t("examples.disabled")}>
      <Select disabled>
        <SelectTrigger>
          <SelectValue placeholder={t("examples.disabled")} />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectItem value="apple">{t("homeCards.apple")}</SelectItem>
            <SelectItem value="banana">{t("homeCards.banana")}</SelectItem>
            <SelectItem value="blueberry">{t("examples.shared.blueberry")}</SelectItem>
            <SelectItem value="grapes" disabled>
              {t("examples.select.grapes")}
            </SelectItem>
            <SelectItem value="pineapple">{t("examples.select.pineapple")}</SelectItem>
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
  const [plan, setPlan] = React.useState<string>(plans[0].name)

  const selectedPlan = plans.find((p) => p.name === plan)

  return (
    <Example title={t("examples.subscriptionPlan")}>
      <Select value={plan} onValueChange={setPlan}>
        <SelectTrigger className="h-auto! w-72">
          <SelectValue>
            {selectedPlan && <SelectPlanItem plan={selectedPlan} />}
          </SelectValue>
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            {plans.map((plan) => (
              <SelectItem key={plan.name} value={plan.name}>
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

function SelectInDialog() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.section.s004")}>
      <Dialog>
        <DialogTrigger asChild>
          <Button variant="outline">{t("examples.openDialog")}</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t("examples.more.m008")}</DialogTitle>
            <DialogDescription>
              {t("examples.phrase.p006")}
            </DialogDescription>
          </DialogHeader>
          <Select>
            <SelectTrigger>
              <SelectValue placeholder={t("examples.select.aFruit")} />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectItem value="apple">{t("homeCards.apple")}</SelectItem>
                <SelectItem value="banana">{t("homeCards.banana")}</SelectItem>
                <SelectItem value="blueberry">{t("examples.shared.blueberry")}</SelectItem>
                <SelectItem value="grapes">{t("examples.select.grapes")}</SelectItem>
                <SelectItem value="pineapple">{t("examples.select.pineapple")}</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </DialogContent>
      </Dialog>
    </Example>
  )
}
