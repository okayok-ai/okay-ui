"use client"

import { useTranslations } from "@/lib/i18n/use-translations"

import {
  Example,
  ExampleWrapper,
} from "@/registry/bases/radix/components/example"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/registry/bases/radix/ui/accordion"
import { Button } from "@/registry/bases/radix/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/registry/bases/radix/ui/card"
import { IconPlaceholder } from "@/app/(create)/components/icon-placeholder"

export default function AccordionExample() {
  return (
    <ExampleWrapper className="w-full max-w-4xl lg:grid-cols-1 2xl:max-w-4xl 2xl:grid-cols-1">
      <AccordionBasic />
      <AccordionMultiple />
      <AccordionWithBorders />
      <AccordionInCard />
      <AccordionWithDisabled />
    </ExampleWrapper>
  )
}

function AccordionBasic() {
  const { t } = useTranslations()
  const items = [
    {
      value: "item-1",
      trigger: t("examples.accordion.accessible"),
      content: t("examples.accordion.accessibleAnswer"),
    },
    {
      value: "item-2",
      trigger: t("examples.accordion.styled"),
      content:
        t("examples.accordion.styledAnswer"),
    },
    {
      value: "item-3",
      trigger: t("examples.accordion.animated"),
      content:
        t("examples.accordion.animatedAnswer"),
    },
  ]

  return (
    <Example title={t("visitor.basic")}>
      <Accordion type="single" collapsible className="mx-auto max-w-lg">
        {items.map((item) => (
          <AccordionItem key={item.value} value={item.value}>
            <AccordionTrigger>{item.trigger}</AccordionTrigger>
            <AccordionContent>{item.content}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </Example>
  )
}

function AccordionMultiple() {
  const { t } = useTranslations()

  const items = [
    {
      value: "item-1",
      trigger:
        t("examples.accordion.auth"),
      content:
        t("examples.accordion.authAnswer"),
    },
    {
      value: "item-2",
      trigger:
        t("examples.accordion.distributed"),
      content:
        t("examples.accordion.distributedAnswer"),
    },
  ]

  return (
    <Example title={t("examples.section.s007")}>
      <Accordion type="multiple" className="mx-auto max-w-lg">
        {items.map((item) => (
          <AccordionItem key={item.value} value={item.value}>
            <AccordionTrigger>{item.trigger}</AccordionTrigger>
            <AccordionContent>{item.content}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </Example>
  )
}

function AccordionWithBorders() {
  const { t } = useTranslations()

  const items = [
    {
      value: "billing",
      trigger: t("examples.accordion.billing"),
      content:
        t("examples.accordion.billingAnswer"),
    },
    {
      value: "security",
      trigger: t("examples.accordion.secure"),
      content:
        t("examples.accordion.secureAnswer"),
    },
    {
      value: "integration",
      trigger: t("examples.accordion.integrations"),
      content: (
        <>
          <p>
            {t("examples.accordion.integrationsBody")}
          </p>
          <p>
            {t("examples.paragraph.h018")}
          </p>
        </>
      ),
    },
  ]

  return (
    <Example title={t("examples.heading.h179")}>
      <Accordion
        type="single"
        collapsible
        className="mx-auto max-w-lg style-vega:gap-2 style-nova:gap-2 style-lyra:gap-2"
      >
        {items.map((item) => (
          <AccordionItem
            key={item.value}
            value={item.value}
            className="style-vega:rounded-lg style-vega:border style-nova:rounded-lg style-nova:border style-lyra:border"
          >
            <AccordionTrigger className="font-medium style-vega:px-4 style-vega:text-sm style-nova:px-2.5 style-nova:text-sm style-lyra:px-2 style-lyra:text-xs style-maia:text-sm style-mira:text-xs style-luma:text-sm">
              {item.trigger}
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground style-vega:px-4 style-nova:px-2.5 style-nova:text-sm style-lyra:px-2 style-lyra:text-xs style-maia:px-0 style-mira:px-0 style-luma:px-0">
              {item.content}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </Example>
  )
}

function AccordionInCard() {
  const { t } = useTranslations()
  const items = [
    {
      value: "plans",
      trigger: t("examples.accordion.plans"),
      content: (
        <>
          <p>
            {t("examples.accordion.planTiers")}
            {t("examples.paragraph.h019")}
          </p>
          <p>
            <a href="#">{t("examples.more.m137")}</a> {t("examples.accordion.discountAll")}
            {t("examples.paragraph.h020")}
          </p>
          <Button size="sm">
            {t("examples.phrase.p097")}
            <IconPlaceholder
              lucide="ArrowUpRightIcon"
              tabler="IconArrowUpRight"
              hugeicons="ArrowUpRight01Icon"
              phosphor="ArrowUpRightIcon"
              remixicon="RiArrowRightUpLine"
            />
          </Button>
        </>
      ),
    },
    {
      value: "billing",
      trigger: t("examples.accordion.billing"),
      content: (
        <>
          <p>
            {t("examples.paragraph.h021")}
          </p>
          <p>
            {t("examples.paragraph.h022")}
          </p>
        </>
      ),
    },
    {
      value: "upgrade",
      trigger: t("examples.accordion.changePlan"),
      content: (
        <>
          <p>
            {t("examples.accordion.changePlanBody")}
            {t("examples.paragraph.h023")}
          </p>
          <p>
            {t("examples.paragraph.h024")}
          </p>
        </>
      ),
    },
    {
      value: "cancel",
      trigger: t("examples.accordion.cancel"),
      content: (
        <>
          <p>
            {t("examples.phrase.p098")}
            {t("examples.paragraph.h025")}
          </p>
          <p>
            {t("examples.accordion.afterCancel")}
          </p>
        </>
      ),
    },
    {
      value: "refund",
      trigger: t("examples.accordion.refund"),
      content: (
        <>
          <p>
            {t("examples.paragraph.h026")}
          </p>
          <p>
            {t("examples.paragraph.h027")}
          </p>
        </>
      ),
    },
  ]

  return (
    <Example title={t("examples.section.s010")}>
      <Card className="mx-auto w-full max-w-lg gap-4">
        <CardHeader>
          <CardTitle>{t("examples.accordion.subscriptionAndBilling")}</CardTitle>
          <CardDescription>
            {t("examples.paragraph.g037")}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Accordion
            type="single"
            collapsible
            defaultValue="plans"
            className="style-maia:rounded-md style-mira:rounded-md"
          >
            {items.map((item) => (
              <AccordionItem key={item.value} value={item.value}>
                <AccordionTrigger>{item.trigger}</AccordionTrigger>
                <AccordionContent>{item.content}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </CardContent>
      </Card>
    </Example>
  )
}

function AccordionWithDisabled() {
  const { t } = useTranslations()

  const items = [
    {
      value: "item-1",
      trigger: t("examples.accordion.history"),
      content:
        t("examples.accordion.historyAnswer"),
      disabled: false,
    },
    {
      value: "item-2",
      trigger: t("examples.accordion.premium"),
      content:
        t("examples.accordion.premiumAnswer"),
      disabled: true,
    },
    {
      value: "item-3",
      trigger: t("examples.accordion.updateEmail"),
      content:
        t("examples.accordion.updateEmailAnswer"),
      disabled: false,
    },
  ]

  return (
    <Example title={t("examples.heading.h180")}>
      <Accordion
        type="single"
        collapsible
        className="mx-auto max-w-lg overflow-hidden border style-vega:rounded-lg style-nova:rounded-lg style-lyra:rounded-none style-maia:rounded-lg style-mira:rounded-lg style-luma:rounded-xl style-sera:rounded-none"
      >
        {items.map((item) => (
          <AccordionItem
            key={item.value}
            value={item.value}
            disabled={item.disabled}
            className="p-1 data-open:bg-muted/50 style-sera:p-0"
          >
            <AccordionTrigger className="style-vega:px-4 style-nova:px-2.5 style-lyra:px-2 style-sera:px-4">
              {item.trigger}
            </AccordionTrigger>
            <AccordionContent className="style-vega:px-4 style-nova:px-2.5 style-lyra:px-2 style-sera:px-4">
              {item.content}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </Example>
  )
}
