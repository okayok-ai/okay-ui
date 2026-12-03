"use client"

import { useTranslations } from "@/lib/i18n/use-translations"

import {
  Example,
  ExampleWrapper,
} from "@/registry/bases/radix/components/example"
import { Separator } from "@/registry/bases/radix/ui/separator"

export default function SeparatorExample() {
  return (
    <ExampleWrapper>
      <SeparatorHorizontal />
      <SeparatorVertical />
      <SeparatorVerticalMenu />
      <SeparatorInList />
    </ExampleWrapper>
  )
}

function SeparatorHorizontal() {
  const { t } = useTranslations()

  return (
    <Example title={t("examples.section.s021")}>
      <div className="flex flex-col gap-4 text-sm style-lyra:text-xs/relaxed">
        <div className="flex flex-col gap-1">
          <div className="leading-none font-medium">shadcn/ui</div>
          <div className="text-muted-foreground">
            {t("examples.phrase.p046")}
          </div>
        </div>
        <Separator />
        <div>
          A set of beautifully designed components that you can customize,
          extend, and build on.
        </div>
      </div>
    </Example>
  )
}

function SeparatorVertical() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.section.s005")}>
      <div className="flex h-5 items-center gap-4 text-sm style-lyra:text-xs/relaxed">
        <div>{t("examples.separator.blog")}</div>
        <Separator orientation="vertical" />
        <div>{t("examples.status.s09")}</div>
        <Separator orientation="vertical" />
        <div>{t("examples.separator.source")}</div>
      </div>
    </Example>
  )
}

function SeparatorVerticalMenu() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.heading.h107")}>
      <div className="flex items-center gap-2 text-sm md:gap-4 style-lyra:text-xs/relaxed">
        <div className="flex flex-col gap-1">
          <span className="font-medium">{t("examples.settings")}</span>
          <span className="text-xs text-muted-foreground">
            {t("visitor.managePreferences")}
          </span>
        </div>
        <Separator orientation="vertical" />
        <div className="flex flex-col gap-1">
          <span className="font-medium">{t("examples.account")}</span>
          <span className="text-xs text-muted-foreground">
            {t("visitor.profileSecurity")}
          </span>
        </div>
        <Separator orientation="vertical" />
        <div className="flex flex-col gap-1">
          <span className="font-medium">{t("examples.shared.help")}</span>
          <span className="text-xs text-muted-foreground">{t("examples.separator.supportAndDocs")}</span>
        </div>
      </div>
    </Example>
  )
}

function SeparatorInList() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.heading.h108")}>
      <div className="flex flex-col gap-2 text-sm style-lyra:text-xs/relaxed">
        <dl className="flex items-center justify-between">
          <dt>{t("examples.shared.item1")}</dt>
          <dd className="text-muted-foreground">{t("examples.separator.value1")}</dd>
        </dl>
        <Separator />
        <dl className="flex items-center justify-between">
          <dt>{t("examples.shared.item2")}</dt>
          <dd className="text-muted-foreground">{t("examples.separator.value2")}</dd>
        </dl>
        <Separator />
        <dl className="flex items-center justify-between">
          <dt>{t("examples.shared.item3")}</dt>
          <dd className="text-muted-foreground">{t("examples.separator.value3")}</dd>
        </dl>
      </div>
    </Example>
  )
}
