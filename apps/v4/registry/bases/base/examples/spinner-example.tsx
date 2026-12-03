"use client"

import { useTranslations } from "@/lib/i18n/use-translations"

import {
  Example,
  ExampleWrapper,
} from "@/registry/bases/base/components/example"
import { Badge } from "@/registry/bases/base/ui/badge"
import { Button } from "@/registry/bases/base/ui/button"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/registry/bases/base/ui/empty"
import { Field, FieldLabel } from "@/registry/bases/base/ui/field"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/registry/bases/base/ui/input-group"
import { Spinner } from "@/registry/bases/base/ui/spinner"
import { IconPlaceholder } from "@/app/(create)/components/icon-placeholder"

export default function SpinnerExample() {
  return (
    <ExampleWrapper>
      <SpinnerBasic />
      <SpinnerInButtons />
      <SpinnerInBadges />
      <SpinnerInInputGroup />
      <SpinnerInEmpty />
    </ExampleWrapper>
  )
}

function SpinnerBasic() {
  const { t } = useTranslations()
  return (
    <Example title={t("visitor.basic")}>
      <div className="flex items-center gap-6">
        <Spinner />
        <Spinner className="size-6" />
      </div>
    </Example>
  )
}

function SpinnerInButtons() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.heading.h030")}>
      <div className="flex flex-wrap items-center gap-4">
        <Button>
          <Spinner data-icon="inline-start" /> Submit
        </Button>
        <Button disabled>
          <Spinner data-icon="inline-start" /> Disabled
        </Button>
        <Button variant="outline" disabled>
          <Spinner data-icon="inline-start" /> Outline
        </Button>
        <Button variant="outline" size="icon" disabled>
          <Spinner data-icon="inline-start" />
          <span className="sr-only">{t("visitor.loading")}</span>
        </Button>
      </div>
    </Example>
  )
}

function SpinnerInBadges() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.heading.h031")} className="items-center justify-center">
      <div className="flex flex-wrap items-center justify-center gap-4">
        <Badge>
          <Spinner data-icon="inline-start" />
          {t("examples.shared.badge")}
        </Badge>
        <Badge variant="secondary">
          <Spinner data-icon="inline-start" />
          {t("examples.shared.badge")}
        </Badge>
        <Badge variant="destructive">
          <Spinner data-icon="inline-start" />
          {t("examples.shared.badge")}
        </Badge>
        <Badge variant="outline">
          <Spinner data-icon="inline-start" />
          {t("examples.shared.badge")}
        </Badge>
      </div>
    </Example>
  )
}

function SpinnerInInputGroup() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.heading.h032")}>
      <Field>
        <FieldLabel htmlFor="input-group-spinner">{t("examples.inputGroup.inputGroup")}</FieldLabel>
        <InputGroup>
          <InputGroupInput id="input-group-spinner" />
          <InputGroupAddon>
            <Spinner />
          </InputGroupAddon>
        </InputGroup>
      </Field>
    </Example>
  )
}

function SpinnerInEmpty() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.heading.h033")} containerClassName="lg:col-span-full">
      <Empty className="min-h-[300px]">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <Spinner />
          </EmptyMedia>
          <EmptyTitle>{t("examples.empty.noProjectsYet")}</EmptyTitle>
          <EmptyDescription>
            You haven&apos;t created any projects yet. Get started by creating
            your first project.
          </EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <div className="flex gap-2">
            <Button render={<a href="#" />} nativeButton={false}>
              {t("examples.empty.createProject2")}
            </Button>
            <Button variant="outline">{t("examples.empty.importProject")}</Button>
          </div>
          <Button
            variant="link"
            render={<a href="#" />}
            nativeButton={false}
            className="text-muted-foreground"
          >
            Learn more{" "}
            <IconPlaceholder
              lucide="ArrowRightIcon"
              tabler="IconArrowRight"
              hugeicons="ArrowRight02Icon"
              phosphor="ArrowRightIcon"
              remixicon="RiArrowRightLine"
            />
          </Button>
        </EmptyContent>
      </Empty>
    </Example>
  )
}
