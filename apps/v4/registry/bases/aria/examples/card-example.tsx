"use client"

import { useTranslations } from "@/lib/i18n/use-translations"

import * as React from "react"

import {
  Example,
  ExampleWrapper,
} from "@/registry/bases/aria/components/example"
import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from "@/registry/bases/aria/ui/avatar"
import { Button } from "@/registry/bases/aria/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/registry/bases/aria/ui/card"
import { Field, FieldGroup, FieldLabel } from "@/registry/bases/aria/ui/field"
import { Input } from "@/registry/bases/aria/ui/input"
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@/registry/bases/aria/ui/toggle-group"
import { IconPlaceholder } from "@/app/(create)/components/icon-placeholder"

const spacingOptions = [
  {
    className: "[--card-spacing:--spacing(4)]",
    label: "16px",
    value: "4",
  },
  {
    className: "[--card-spacing:--spacing(5)]",
    label: "20px",
    value: "5",
  },
  {
    className: "[--card-spacing:--spacing(6)]",
    label: "24px",
    value: "6",
  },
  {
    className: "[--card-spacing:--spacing(8)]",
    label: "32px",
    value: "8",
  },
]

export default function CardExample() {
  return (
    <ExampleWrapper>
      <CardDefault />
      <CardSmall />
      <CardContentEdgeToEdge />
      <CardCustomSpacing />
      <CardHeaderWithBorder />
      <CardFooterWithBorder />
      <CardHeaderWithBorderSmall />
      <CardFooterWithBorderSmall />
      <CardWithImage />
      <CardWithImageSmall />
      <CardLogin />
      <CardMeetingNotes />
    </ExampleWrapper>
  )
}

function CardContentEdgeToEdge() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.heading.h140")}>
      <Card className="mx-auto w-full max-w-sm">
        <CardHeader>
          <CardTitle>{t("examples.card.termsOfService")}</CardTitle>
          <CardDescription>
            {t("visitor.reviewTheTermsBeforeAcceptingThe")}
          </CardDescription>
        </CardHeader>
        <CardContent className="-mb-(--card-spacing) px-0">
          <div className="max-h-48 space-y-4 overflow-y-scroll border-t bg-muted/50 px-(--card-spacing) py-4 text-sm leading-relaxed">
            <p>
              These terms govern your use of the workspace, including access to
              shared documents, project files, and collaboration tools.
            </p>
            <p>
              You are responsible for the content you upload and for ensuring
              that your team has the appropriate permissions to view or edit it.
            </p>
            <p>
              We may update features or limits as the service evolves. When
              those changes materially affect your workflow, we will notify your
              workspace administrators.
            </p>
            <p>
              By continuing, you agree to keep your account credentials secure
              and to follow your organization&apos;s acceptable use policies.
            </p>
          </div>
        </CardContent>
        <CardFooter className="justify-end gap-2">
          <Button variant="outline">{t("examples.card.decline")}</Button>
          <Button>{t("examples.card.accept")}</Button>
        </CardFooter>
      </Card>
    </Example>
  )
}

function CardCustomSpacing() {
  const { t } = useTranslations()

  const [spacing, setSpacing] = React.useState("4")
  const selectedSpacing = spacingOptions.find(
    (option) => option.value === spacing
  )

  return (
    <Example title={t("examples.heading.h141")}>
      <div className="mx-auto grid w-full max-w-sm gap-4">
        <ToggleGroup
          selectedKeys={[spacing]}
          onSelectionChange={(keys) => {
            const key = Array.from(keys)[0]
            if (key) {
              setSpacing(String(key))
            }
          }}
          variant="outline"
          size="sm"
          className="justify-center"
        >
          {spacingOptions.map((option) => (
            <ToggleGroupItem key={option.value} id={option.value}>
              {option.label}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
        <Card className={selectedSpacing?.className}>
          <CardHeader>
            <CardTitle>{t("examples.more.m083")}</CardTitle>
            <CardDescription>
              {t("examples.phrase.p052")}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-2 rounded-lg bg-muted/50 p-3 text-sm style-lyra:rounded-none style-sera:rounded-none">
              <div className="flex items-center justify-between gap-2">
                <span className="text-muted-foreground">{t("examples.more.m084")}</span>
                <span className="font-medium">24 / 26</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-muted-foreground">{t("examples.more.m085")}</span>
                <span className="font-medium">2</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </Example>
  )
}

function CardLogin() {
  const { t } = useTranslations()
  return (
    <Example title={t("blocks.login")}>
      <Card className="mx-auto w-full max-w-sm">
        <CardHeader>
          <CardTitle>{t("examples.card.loginToYourAccount")}</CardTitle>
          <CardDescription>
            {t("ui.login.enterEmailBelowLogin")}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="email">{t("examples.email")}</FieldLabel>
                <Input
                  id="email"
                  type="email"
                  placeholder="m@example.com"
                  required
                />
              </Field>
              <Field>
                <div className="flex items-center">
                  <FieldLabel htmlFor="password">{t("examples.password")}</FieldLabel>
                  <a
                    href="#"
                    className="ml-auto inline-block underline-offset-4 hover:underline"
                  >
                    {t("ui.login.forgotYourPassword")}
                  </a>
                </div>
                <Input id="password" type="password" required />
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
        <CardFooter className="flex-col gap-2">
          <Button type="submit" className="w-full">
            {t("blocks.login")}
          </Button>
          <Button variant="outline" className="w-full">
            {t("ui.login.withGoogle")}
          </Button>
          <div className="mt-4 text-center">
            Don&apos;t have an account?{" "}
            <a href="#" className="underline underline-offset-4">
              {t("ui.login.signUp")}
            </a>
          </div>
        </CardFooter>
      </Card>
    </Example>
  )
}

function CardMeetingNotes() {
  const { t } = useTranslations()

  return (
    <Example title={t("examples.heading.h142")}>
      <Card className="mx-auto w-full max-w-sm">
        <CardHeader>
          <CardTitle>{t("examples.more.m086")}</CardTitle>
          <CardDescription>
            {t("examples.phrase.p053")}
          </CardDescription>
          <CardAction>
            <Button variant="outline" size="sm">
              <IconPlaceholder
                lucide="CaptionsIcon"
                tabler="IconTextCaption"
                hugeicons="TextCheckIcon"
                phosphor="TextTIcon"
                remixicon="RiTextWrap"
                data-icon="inline-start"
              />
              Transcribe
            </Button>
          </CardAction>
        </CardHeader>
        <CardContent>
          <p>
            Client requested dashboard redesign with focus on mobile
            responsiveness.
          </p>
          <ol className="mt-4 flex list-decimal flex-col gap-2 pl-6">
            <li>{t("examples.more.m087")}</li>
            <li>{t("examples.more.m088")}</li>
            <li>{t("examples.more.m089")}</li>
            <li>{t("examples.more.m090")}</li>
            <li>{t("examples.more.m091")}</li>
          </ol>
        </CardContent>
        <CardFooter>
          <AvatarGroup>
            <Avatar>
              <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
              <AvatarFallback>CN</AvatarFallback>
            </Avatar>
            <Avatar>
              <AvatarImage
                src="https://github.com/maxleiter.png"
                alt="@maxleiter"
              />
              <AvatarFallback>LR</AvatarFallback>
            </Avatar>
            <Avatar>
              <AvatarImage
                src="https://github.com/evilrabbit.png"
                alt="@evilrabbit"
              />
              <AvatarFallback>ER</AvatarFallback>
            </Avatar>
            <AvatarGroupCount>+8</AvatarGroupCount>
          </AvatarGroup>
        </CardFooter>
      </Card>
    </Example>
  )
}

function CardWithImage() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.heading.h143")}>
      <Card size="default" className="relative mx-auto w-full max-w-sm pt-0">
        <div className="absolute inset-0 z-30 aspect-video bg-primary opacity-50 mix-blend-color" />
        <img
          src="https://images.unsplash.com/photo-1604076850742-4c7221f3101b?q=80&w=1887&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="Photo by mymind on Unsplash"
          title={t("ui.observabilityCard.photoMymindUnsplash")}
          className="relative z-20 aspect-video w-full object-cover brightness-60 grayscale"
        />
        <CardHeader>
          <CardTitle>{t("examples.item.beautifulLandscape")}</CardTitle>
          <CardDescription>
            {t("examples.item.stunningView")}
          </CardDescription>
        </CardHeader>
        <CardFooter>
          <Button className="w-full">
            <IconPlaceholder
              lucide="PlusIcon"
              tabler="IconPlus"
              hugeicons="Add01Icon"
              phosphor="PlusIcon"
              remixicon="RiAddLine"
              data-icon="inline-start"
            />
            {t("examples.button")}
          </Button>
        </CardFooter>
      </Card>
    </Example>
  )
}

function CardWithImageSmall() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.heading.h144")}>
      <Card size="sm" className="relative mx-auto w-full max-w-sm pt-0">
        <div className="absolute inset-0 z-30 aspect-video bg-primary opacity-50 mix-blend-color" />
        <img
          src="https://images.unsplash.com/photo-1604076850742-4c7221f3101b?q=80&w=1887&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="Photo by mymind on Unsplash"
          title={t("ui.observabilityCard.photoMymindUnsplash")}
          className="relative z-20 aspect-video w-full object-cover brightness-60 grayscale"
        />
        <CardHeader>
          <CardTitle>{t("examples.item.beautifulLandscape")}</CardTitle>
          <CardDescription>
            {t("examples.item.stunningView")}
          </CardDescription>
        </CardHeader>
        <CardFooter>
          <Button size="sm" className="w-full">
            <IconPlaceholder
              lucide="PlusIcon"
              tabler="IconPlus"
              hugeicons="Add01Icon"
              phosphor="PlusIcon"
              remixicon="RiAddLine"
              data-icon="inline-start"
            />
            {t("examples.button")}
          </Button>
        </CardFooter>
      </Card>
    </Example>
  )
}

function CardHeaderWithBorder() {
  const { t } = useTranslations()

  return (
    <Example title={t("examples.heading.h145")}>
      <Card className="mx-auto w-full max-w-sm">
        <CardHeader className="border-b">
          <CardTitle>{t("examples.item.headerWithBorder")}</CardTitle>
          <CardDescription>
            {t("examples.phrase.p054")}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p>
            The header has a border-b class applied, creating a visual
            separation between the header and content sections.
          </p>
        </CardContent>
      </Card>
    </Example>
  )
}

function CardFooterWithBorder() {
  const { t } = useTranslations()

  return (
    <Example title={t("examples.item.footerWithBorder")}>
      <Card className="mx-auto w-full max-w-sm">
        <CardContent>
          <p>
            The footer has a border-t class applied, creating a visual
            separation between the content and footer sections.
          </p>
        </CardContent>
        <CardFooter className="border-t">
          <Button variant="outline" className="w-full">
            {t("examples.item.footerWithBorder")}
          </Button>
        </CardFooter>
      </Card>
    </Example>
  )
}

function CardDefault() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.item.defaultSize")}>
      <Card size="default" className="mx-auto w-full max-w-sm">
        <CardHeader>
          <CardTitle>{t("examples.more.m092")}</CardTitle>
          <CardDescription>
            {t("examples.phrase.p055")}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p>
            The card component supports a size prop that defaults to
            &quot;default&quot; for standard spacing and sizing.
          </p>
        </CardContent>
        <CardFooter>
          <Button variant="outline" className="w-full">
            {t("visitor.action")}
          </Button>
        </CardFooter>
      </Card>
    </Example>
  )
}

function CardSmall() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.item.smallSize")}>
      <Card size="sm" className="mx-auto w-full max-w-sm">
        <CardHeader>
          <CardTitle>{t("examples.card.smallCard")}</CardTitle>
          <CardDescription>
            {t("visitor.thisCardUsesTheSmallSize")}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p>
            The card component supports a size prop that can be set to
            &quot;sm&quot; for a more compact appearance.
          </p>
        </CardContent>
        <CardFooter>
          <Button variant="outline" size="sm" className="w-full">
            {t("visitor.action")}
          </Button>
        </CardFooter>
      </Card>
    </Example>
  )
}

function CardHeaderWithBorderSmall() {
  const { t } = useTranslations()

  return (
    <Example title={t("examples.heading.h146")}>
      <Card size="sm" className="mx-auto w-full max-w-sm">
        <CardHeader className="border-b">
          <CardTitle>{t("examples.item.headerWithBorder")}</CardTitle>
          <CardDescription>
            {t("examples.phrase.p056")}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p>
            The header has a border-b class applied, creating a visual
            separation between the header and content sections.
          </p>
        </CardContent>
      </Card>
    </Example>
  )
}

function CardFooterWithBorderSmall() {
  const { t } = useTranslations()

  return (
    <Example title={`${t("examples.item.footerWithBorder")} (Small)`}>
      <Card size="sm" className="mx-auto w-full max-w-sm">
        <CardContent>
          <p>
            The footer has a border-t class applied, creating a visual
            separation between the content and footer sections.
          </p>
        </CardContent>
        <CardFooter className="border-t">
          <Button variant="outline" size="sm" className="w-full">
            {t("examples.item.footerWithBorder")}
          </Button>
        </CardFooter>
      </Card>
    </Example>
  )
}
