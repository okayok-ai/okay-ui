"use client"

import { useTranslations } from "@/lib/i18n/use-translations"

import {
  Example,
  ExampleWrapper,
} from "@/registry/bases/radix/components/example"
import {
  Alert,
  AlertAction,
  AlertDescription,
  AlertTitle,
} from "@/registry/bases/radix/ui/alert"
import { Badge } from "@/registry/bases/radix/ui/badge"
import { Button } from "@/registry/bases/radix/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/registry/bases/radix/ui/card"
import { Field, FieldGroup, FieldLabel } from "@/registry/bases/radix/ui/field"
import { Input } from "@/registry/bases/radix/ui/input"
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@/registry/bases/radix/ui/item"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/registry/bases/radix/ui/select"
import { IconPlaceholder } from "@/app/(create)/components/icon-placeholder"

export default function AlertExample() {
  return (
    <ExampleWrapper className="lg:grid-cols-1">
      <AlertExample1 />
      <AlertExample2 />
      <AlertExample3 />
      <AlertExample4 />
      <AlertExample5 />
    </ExampleWrapper>
  )
}

function AlertExample1() {
  const { t } = useTranslations()
  return (
    <Example title={t("visitor.basic")} className="style-sera:bg-transparent">
      <div className="mx-auto flex w-full max-w-lg flex-col gap-4">
        <Alert>
          <AlertTitle>{t("examples.item.changesSaved")}</AlertTitle>
        </Alert>
        <Alert>
          <AlertTitle>{t("examples.item.changesSaved")}</AlertTitle>
          <AlertDescription>
            {t("examples.phrase.p105")}
          </AlertDescription>
        </Alert>
        <Alert>
          <AlertDescription>
            {t("examples.phrase.p106")}
          </AlertDescription>
        </Alert>
      </div>
    </Example>
  )
}

function AlertExample2() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.section.s001")} className="style-sera:bg-transparent">
      <div className="mx-auto flex w-full max-w-lg flex-col gap-4">
        <Alert>
          <IconPlaceholder
            lucide="CircleAlertIcon"
            tabler="IconExclamationCircle"
            hugeicons="AlertCircleIcon"
            phosphor="WarningCircleIcon"
            remixicon="RiErrorWarningLine"
          />
          <AlertTitle>
            Let&apos;s try one with icon, title and a <a href="#">link</a>.
          </AlertTitle>
        </Alert>
        <Alert>
          <IconPlaceholder
            lucide="CircleAlertIcon"
            tabler="IconExclamationCircle"
            hugeicons="AlertCircleIcon"
            phosphor="WarningCircleIcon"
            remixicon="RiErrorWarningLine"
          />
          <AlertDescription>
            This one has an icon and a description only. No title.{" "}
            <a href="#">{t("examples.more.m143")}</a> and a <a href="#">second link</a>.
          </AlertDescription>
        </Alert>

        <Alert>
          <IconPlaceholder
            lucide="CircleAlertIcon"
            tabler="IconExclamationCircle"
            hugeicons="AlertCircleIcon"
            phosphor="WarningCircleIcon"
            remixicon="RiErrorWarningLine"
          />
          <AlertTitle>{t("visitor.successYourChangesHaveBeenSaved")}</AlertTitle>
          <AlertDescription>
            {t("visitor.thisIsAnAlertWithIcon")}
          </AlertDescription>
        </Alert>
        <Alert>
          <IconPlaceholder
            lucide="CircleAlertIcon"
            tabler="IconExclamationCircle"
            hugeicons="AlertCircleIcon"
            phosphor="WarningCircleIcon"
            remixicon="RiErrorWarningLine"
          />
          <AlertTitle>
            This is a very long alert title that demonstrates how the component
            handles extended text content and potentially wraps across multiple
            lines
          </AlertTitle>
        </Alert>
        <Alert>
          <IconPlaceholder
            lucide="CircleAlertIcon"
            tabler="IconExclamationCircle"
            hugeicons="AlertCircleIcon"
            phosphor="WarningCircleIcon"
            remixicon="RiErrorWarningLine"
          />
          <AlertDescription>
            This is a very long alert description that demonstrates how the
            component handles extended text content and potentially wraps across
            multiple lines
          </AlertDescription>
        </Alert>
        <Alert>
          <IconPlaceholder
            lucide="CircleAlertIcon"
            tabler="IconExclamationCircle"
            hugeicons="AlertCircleIcon"
            phosphor="WarningCircleIcon"
            remixicon="RiErrorWarningLine"
          />
          <AlertTitle>
            This is an extremely long alert title that spans multiple lines to
            demonstrate how the component handles very lengthy headings while
            maintaining readability and proper text wrapping behavior
          </AlertTitle>
          <AlertDescription>
            This is an equally long description that contains detailed
            information about the alert. It shows how the component can
            accommodate extensive content while preserving proper spacing,
            alignment, and readability across different screen sizes and
            viewport widths. This helps ensure the user experience remains
            consistent regardless of the content length.
          </AlertDescription>
        </Alert>
      </div>
    </Example>
  )
}

function AlertExample3() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.destructive")} className="style-sera:bg-transparent">
      <div className="mx-auto flex w-full max-w-lg flex-col gap-4">
        <Alert variant="destructive">
          <IconPlaceholder
            lucide="CircleAlertIcon"
            tabler="IconExclamationCircle"
            hugeicons="AlertCircleIcon"
            phosphor="WarningCircleIcon"
            remixicon="RiErrorWarningLine"
          />
          <AlertTitle>{t("examples.more.m144")}</AlertTitle>
          <AlertDescription>
            {t("visitor.yourSessionHasExpiredPleaseLog")}
          </AlertDescription>
        </Alert>
        <Alert variant="destructive">
          <IconPlaceholder
            lucide="CircleAlertIcon"
            tabler="IconExclamationCircle"
            hugeicons="AlertCircleIcon"
            phosphor="WarningCircleIcon"
            remixicon="RiErrorWarningLine"
          />
          <AlertTitle>{t("visitor.unableToProcessYourPayment")}</AlertTitle>
          <AlertDescription>
            <p>
              Please verify your <a href="#">billing information</a> and try
              again.
            </p>
            <ul className="list-inside list-disc">
              <li>{t("visitor.checkYourCardDetails")}</li>
              <li>{t("visitor.ensureSufficientFunds")}</li>
              <li>{t("visitor.verifyBillingAddress")}</li>
            </ul>
          </AlertDescription>
        </Alert>
      </div>
    </Example>
  )
}

function AlertExample4() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.section.s032")} className="style-sera:bg-transparent">
      <div className="mx-auto flex w-full max-w-lg flex-col gap-4">
        <Alert>
          <IconPlaceholder
            lucide="CircleAlertIcon"
            tabler="IconExclamationCircle"
            hugeicons="AlertCircleIcon"
            phosphor="WarningCircleIcon"
            remixicon="RiErrorWarningLine"
          />
          <AlertTitle>{t("examples.item.markedSpam")}</AlertTitle>
          <AlertAction>
            <Button size="xs">{t("create.undo")}</Button>
          </AlertAction>
        </Alert>
        <Alert>
          <IconPlaceholder
            lucide="CircleAlertIcon"
            tabler="IconExclamationCircle"
            hugeicons="AlertCircleIcon"
            phosphor="WarningCircleIcon"
            remixicon="RiErrorWarningLine"
          />
          <AlertTitle>{t("examples.item.markedSpam")}</AlertTitle>
          <AlertDescription>
            This is a very long alert title that demonstrates how the component
            handles extended text content.
          </AlertDescription>
          <AlertAction>
            <Badge variant="secondary">{t("examples.shared.badge")}</Badge>
          </AlertAction>
        </Alert>
      </div>
    </Example>
  )
}

function AlertExample5() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.heading.tail7")} className="style-sera:bg-transparent">
      <Card className="mx-auto w-full max-w-lg">
        <CardHeader>
          <CardTitle>{t("examples.empty.createProject2")}</CardTitle>
          <CardDescription>
            Fill in the form below to create a new project.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4 style-sera:gap-8">
          <Alert>
            <IconPlaceholder
              lucide="CircleAlertIcon"
              tabler="IconExclamationCircle"
              hugeicons="AlertCircleIcon"
              phosphor="WarningCircleIcon"
              remixicon="RiErrorWarningLine"
            />
            <AlertTitle>
              You have reached the limit of 3 free projects.
            </AlertTitle>
            <AlertDescription>
              Upgrade to Pro to create unlimited projects.
            </AlertDescription>
          </Alert>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="project-name">{t("examples.name")}</FieldLabel>
              <Input id="project-name" placeholder={t("examples.aria.a057")} />
            </Field>
            <Field>
              <FieldLabel htmlFor="project-framework">{t("examples.combobox.framework")}</FieldLabel>
              <Select>
                <SelectTrigger id="project-framework">
                  <SelectValue placeholder={t("examples.combobox.selectAFramework")} />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectItem value="next">Next.js</SelectItem>
                    <SelectItem value="remix">Remix</SelectItem>
                    <SelectItem value="astro">Astro</SelectItem>
                    <SelectItem value="nuxt">Nuxt</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            </Field>
          </FieldGroup>
          <Item variant="outline">
            <ItemMedia variant="image" className="border">
              <IconPlaceholder
                lucide="FolderIcon"
                tabler="IconFolder"
                hugeicons="Folder01Icon"
                phosphor="FolderIcon"
                remixicon="RiFolderLine"
              />
            </ItemMedia>
            <ItemContent>
              <ItemTitle>{t("examples.phrase.p028")}</ItemTitle>
              <ItemDescription>Created 2 days ago</ItemDescription>
            </ItemContent>
          </Item>
        </CardContent>
        <CardFooter>
          <Button className="w-full">{t("examples.empty.createProject2")}</Button>
        </CardFooter>
      </Card>
    </Example>
  )
}
