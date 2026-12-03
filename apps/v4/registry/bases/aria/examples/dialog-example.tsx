"use client"

import { useTranslations } from "@/lib/i18n/use-translations"

import * as React from "react"

import {
  Example,
  ExampleWrapper,
} from "@/registry/bases/aria/components/example"
import { Button } from "@/registry/bases/aria/ui/button"
import { Checkbox } from "@/registry/bases/aria/ui/checkbox"
import {
  Dialog,
  DialogClose,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/registry/bases/aria/ui/dialog"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
  FieldSet,
  FieldTitle,
} from "@/registry/bases/aria/ui/field"
import { Input } from "@/registry/bases/aria/ui/input"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/registry/bases/aria/ui/input-group"
import { Kbd } from "@/registry/bases/aria/ui/kbd"
import {
  NativeSelect,
  NativeSelectOption,
} from "@/registry/bases/aria/ui/native-select"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@/registry/bases/aria/ui/select"
import { Switch } from "@/registry/bases/aria/ui/switch"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/registry/bases/aria/ui/tabs"
import { Textarea } from "@/registry/bases/aria/ui/textarea"
import { Tooltip, TooltipTrigger } from "@/registry/bases/aria/ui/tooltip"
import { IconPlaceholder } from "@/app/(create)/components/icon-placeholder"

export default function DialogExample() {
  return (
    <ExampleWrapper>
      <DialogWithForm />
      <DialogScrollableContent />
      <DialogWithStickyFooter />
      <DialogNoCloseButton />
      <DialogChatSettings />
    </ExampleWrapper>
  )
}

function DialogWithForm() {
  const { t } = useTranslations()
  return (
    <Example title="With Form" className="items-center justify-center">
      <DialogTrigger>
        <form>
          <Button variant="outline">{t("examples.drawer.editProfile")}</Button>
          <Dialog>
            <DialogHeader>
              <DialogTitle>{t("examples.editProfile")}</DialogTitle>
              <DialogDescription>
                Make changes to your profile here. Click save when you&apos;re
                done. Your profile will be updated immediately.
              </DialogDescription>
            </DialogHeader>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="name-1">{t("examples.name")}</FieldLabel>
                <Input id="name-1" name="name" defaultValue="Pedro Duarte" />
              </Field>
              <Field>
                <FieldLabel htmlFor="username-1">{t("examples.username")}</FieldLabel>
                <Input
                  id="username-1"
                  name="username"
                  defaultValue="@peduarte"
                />
              </Field>
            </FieldGroup>
            <DialogFooter>
              <DialogClose variant="outline">{t("common.cancel")}</DialogClose>
              <Button type="submit">{t("examples.saveChanges")}</Button>
            </DialogFooter>
          </Dialog>
        </form>
      </DialogTrigger>
    </Example>
  )
}

function DialogScrollableContent() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.scrollableContent")} className="items-center justify-center">
      <DialogTrigger>
        <Button variant="outline">{t("examples.scrollableContent")}</Button>
        <Dialog>
          <DialogHeader>
            <DialogTitle>{t("examples.scrollableContent")}</DialogTitle>
            <DialogDescription>
              {t("examples.scrollableDescription")}
            </DialogDescription>
          </DialogHeader>
          <div className="no-scrollbar max-h-[70vh] overflow-y-auto style-vega:-mx-6 style-vega:px-6 style-nova:-mx-4 style-nova:px-4 style-lyra:-mx-4 style-lyra:px-4 style-maia:-mx-6 style-maia:px-6 style-mira:-mx-4 style-mira:px-4 style-luma:-mx-6 style-luma:px-6 style-rhea:-mx-6 style-rhea:px-6">
            {Array.from({ length: 10 }).map((_, index) => (
              <p
                key={index}
                className="mb-4 leading-normal style-lyra:mb-2 style-lyra:leading-relaxed"
              >
                {t("examples.placeholderParagraph")}
              </p>
            ))}
          </div>
        </Dialog>
      </DialogTrigger>
    </Example>
  )
}

function DialogWithStickyFooter() {
  const { t } = useTranslations()

  return (
    <Example title={t("examples.stickyFooter")} className="items-center justify-center">
      <DialogTrigger>
        <Button variant="outline">{t("examples.stickyFooter")}</Button>
        <Dialog>
          <DialogHeader>
            <DialogTitle>{t("examples.scrollableContent")}</DialogTitle>
            <DialogDescription>
              {t("examples.scrollableDescription")}
            </DialogDescription>
          </DialogHeader>
          <div className="no-scrollbar max-h-[70vh] overflow-y-auto style-vega:-mx-6 style-vega:px-6 style-nova:-mx-4 style-nova:px-4 style-lyra:-mx-4 style-lyra:px-4 style-maia:-mx-6 style-maia:px-6 style-mira:-mx-4 style-mira:px-4 style-luma:-mx-6 style-luma:px-6 style-rhea:-mx-6 style-rhea:px-6">
            {Array.from({ length: 10 }).map((_, index) => (
              <p
                key={index}
                className="mb-4 leading-normal style-lyra:mb-2 style-lyra:leading-relaxed"
              >
                {t("examples.placeholderParagraph")}
              </p>
            ))}
          </div>
          <DialogFooter>
            <DialogClose variant="outline">{t("examples.close")}</DialogClose>
          </DialogFooter>
        </Dialog>
      </DialogTrigger>
    </Example>
  )
}

function DialogNoCloseButton() {
  const { t } = useTranslations()

  return (
    <Example title={t("examples.noCloseButton")} className="items-center justify-center">
      <DialogTrigger>
        <Button variant="outline">{t("examples.noCloseButton")}</Button>
        <Dialog showCloseButton={false}>
          <DialogHeader>
            <DialogTitle>{t("examples.noCloseButton")}</DialogTitle>
            <DialogDescription>
              This dialog doesn&apos;t have a close button in the top-right
              corner.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose variant="outline">{t("examples.close")}</DialogClose>
          </DialogFooter>
        </Dialog>
      </DialogTrigger>
    </Example>
  )
}

const spokenLanguages = [
  { label: "Auto", value: "auto" },
  { label: "English", value: "en" },
  { label: "Spanish", value: "es" },
  { label: "French", value: "fr" },
  { label: "German", value: "de" },
  { label: "Italian", value: "it" },
  { label: "Portuguese", value: "pt" },
  { label: "Russian", value: "ru" },
  { label: "Chinese", value: "zh" },
  { label: "Japanese", value: "ja" },
  { label: "Korean", value: "ko" },
  { label: "Arabic", value: "ar" },
  { label: "Hindi", value: "hi" },
  { label: "Bengali", value: "bn" },
  { label: "Telugu", value: "te" },
  { label: "Marathi", value: "mr" },
  { label: "Kannada", value: "kn" },
  { label: "Malayalam", value: "ml" },
]

const voices = [
  { label: "Samantha", value: "samantha" },
  { label: "Alex", value: "alex" },
  { label: "Fred", value: "fred" },
  { label: "Victoria", value: "victoria" },
  { label: "Tom", value: "tom" },
  { label: "Karen", value: "karen" },
  { label: "Sam", value: "sam" },
  { label: "Daniel", value: "daniel" },
]

const themes = [
  { label: "Light", value: "light" },
  { label: "Dark", value: "dark" },
  { label: "System", value: "system" },
]

const accents = [
  { label: "Default", value: "default" },
  { label: "Red", value: "red" },
  { label: "Blue", value: "blue" },
  { label: "Green", value: "green" },
  { label: "Purple", value: "purple" },
  { label: "Pink", value: "pink" },
]

function DialogChatSettings() {
  const { t } = useTranslations()
  const [tab, setTab] = React.useState("general")
  const [theme, setTheme] = React.useState("system")
  const [accentColor, setAccentColor] = React.useState("default")
  const [spokenLanguage, setSpokenLanguage] = React.useState("en")
  const [voice, setVoice] = React.useState("samantha")

  return (
    <Example title="Chat Settings" className="items-center justify-center">
      <DialogTrigger>
        <Button variant="outline">Chat Settings</Button>
        <Dialog className="min-w-md">
          <DialogHeader>
            <DialogTitle>Chat Settings</DialogTitle>
            <DialogDescription>
              Customize your chat settings: theme, accent color, spoken
              language, voice, personality, and custom instructions.
            </DialogDescription>
          </DialogHeader>
          <div className="flex flex-col gap-4">
            <NativeSelect
              value={tab}
              onChange={(e) => setTab(e.target.value)}
              className="w-full md:hidden"
            >
              <NativeSelectOption value="general">{t("ui.general")}</NativeSelectOption>
              <NativeSelectOption value="notifications">
                {t("examples.notifications")}
              </NativeSelectOption>
              <NativeSelectOption value="personalization">
                {t("visitor.personalization")}
              </NativeSelectOption>
              <NativeSelectOption value="security">{t("examples.shared.security")}</NativeSelectOption>
            </NativeSelect>
            <Tabs
              selectedKey={tab}
              onSelectionChange={(key) => setTab(String(key))}
            >
              <TabsList className="hidden w-full md:flex">
                <TabsTrigger id="general">{t("ui.general")}</TabsTrigger>
                <TabsTrigger id="notifications">{t("examples.notifications")}</TabsTrigger>
                <TabsTrigger id="personalization">{t("visitor.personalization")}</TabsTrigger>
                <TabsTrigger id="security">{t("examples.shared.security")}</TabsTrigger>
              </TabsList>
              <div className="border **:data-[slot=select-trigger]:min-w-[125px] style-vega:min-h-[550px] style-vega:rounded-lg style-vega:p-6 style-nova:min-h-[460px] style-nova:rounded-lg style-nova:p-4 style-lyra:min-h-[450px] style-lyra:rounded-none style-lyra:p-4 style-maia:min-h-[550px] style-maia:rounded-xl style-maia:p-6 style-mira:min-h-[450px] style-mira:rounded-md style-mira:p-4 style-luma:min-h-[550px] style-luma:rounded-xl style-luma:p-6 style-rhea:min-h-[480px] style-rhea:rounded-2xl style-rhea:p-6">
                <TabsContent id="general">
                  <FieldSet>
                    <FieldGroup>
                      <Field orientation="horizontal">
                        <FieldLabel htmlFor="theme">{t("create.theme")}</FieldLabel>
                        <Select
                          value={theme}
                          onChange={(value) => setTheme(String(value))}
                        >
                          <SelectTrigger id="theme">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent placement="bottom end">
                            <SelectGroup>
                              {themes.map((theme) => (
                                <SelectItem key={theme.value} id={theme.value}>
                                  {theme.label}
                                </SelectItem>
                              ))}
                            </SelectGroup>
                          </SelectContent>
                        </Select>
                      </Field>
                      <FieldSeparator />
                      <Field orientation="horizontal">
                        <FieldLabel htmlFor="accent-color">
                          {t("examples.phrase.p099")}
                        </FieldLabel>
                        <Select
                          value={accentColor}
                          onChange={(value) => setAccentColor(String(value))}
                        >
                          <SelectTrigger id="accent-color">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent placement="bottom end">
                            <SelectGroup>
                              {accents.map((accent) => (
                                <SelectItem
                                  key={accent.value}
                                  id={accent.value}
                                >
                                  {accent.label}
                                </SelectItem>
                              ))}
                            </SelectGroup>
                          </SelectContent>
                        </Select>
                      </Field>
                      <FieldSeparator />
                      <Field orientation="responsive">
                        <FieldContent>
                          <FieldLabel htmlFor="spoken-language">
                            {t("visitor.spokenLanguage")}
                          </FieldLabel>
                          <FieldDescription>
                            For best results, select the language you mainly
                            speak. If it&apos;s not listed, it may still be
                            supported via auto-detection.
                          </FieldDescription>
                        </FieldContent>
                        <Select
                          value={spokenLanguage}
                          onChange={(value) => setSpokenLanguage(String(value))}
                        >
                          <SelectTrigger id="spoken-language">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent placement="bottom end">
                            <SelectGroup>
                              {spokenLanguages.map((language) => (
                                <SelectItem
                                  key={language.value}
                                  id={language.value}
                                >
                                  {language.label}
                                </SelectItem>
                              ))}
                            </SelectGroup>
                          </SelectContent>
                        </Select>
                      </Field>
                      <FieldSeparator />
                      <Field orientation="horizontal">
                        <FieldLabel htmlFor="voice">Voice</FieldLabel>
                        <Select
                          value={voice}
                          onChange={(value) => setVoice(String(value))}
                        >
                          <SelectTrigger id="voice">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent placement="bottom end">
                            <SelectGroup>
                              {voices.map((voice) => (
                                <SelectItem key={voice.value} id={voice.value}>
                                  {voice.label}
                                </SelectItem>
                              ))}
                            </SelectGroup>
                          </SelectContent>
                        </Select>
                      </Field>
                    </FieldGroup>
                  </FieldSet>
                </TabsContent>
                <TabsContent id="notifications">
                  <FieldGroup>
                    <FieldSet>
                      <FieldLabel>{t("examples.field.responses")}</FieldLabel>
                      <FieldDescription>
                        Get notified when ChatGPT responds to requests that take
                        time, like research or image generation.
                      </FieldDescription>
                      <FieldGroup data-slot="checkbox-group">
                        <Field orientation="horizontal">
                          <Checkbox id="push" defaultSelected isDisabled />
                          <FieldLabel htmlFor="push" className="font-normal">
                            {t("visitor.pushNotifications")}
                          </FieldLabel>
                        </Field>
                      </FieldGroup>
                    </FieldSet>
                    <FieldSeparator />
                    <FieldSet>
                      <FieldLabel>{t("pages.tasks")}</FieldLabel>
                      <FieldDescription>
                        Get notified when tasks you&apos;ve created have
                        updates. <a href="#">{t("examples.field.manageTasks")}</a>
                      </FieldDescription>
                      <FieldGroup data-slot="checkbox-group">
                        <Field orientation="horizontal">
                          <Checkbox id="push-tasks" />
                          <FieldLabel
                            htmlFor="push-tasks"
                            className="font-normal"
                          >
                            {t("visitor.pushNotifications")}
                          </FieldLabel>
                        </Field>
                        <Field orientation="horizontal">
                          <Checkbox id="email-tasks" />
                          <FieldLabel
                            htmlFor="email-tasks"
                            className="font-normal"
                          >
                            {t("visitor.emailNotifications")}
                          </FieldLabel>
                        </Field>
                      </FieldGroup>
                    </FieldSet>
                  </FieldGroup>
                </TabsContent>
                <TabsContent id="personalization">
                  <FieldGroup>
                    <Field orientation="responsive">
                      <FieldLabel htmlFor="nickname">Nickname</FieldLabel>
                      <InputGroup>
                        <InputGroupInput
                          id="nickname"
                          placeholder="Broski"
                          className="@md/field-group:max-w-[200px]"
                        />
                        <InputGroupAddon align="inline-end">
                          <TooltipTrigger>
                            <InputGroupButton size="icon-xs">
                              <IconPlaceholder
                                lucide="InfoIcon"
                                tabler="IconInfoCircle"
                                hugeicons="AlertCircleIcon"
                                phosphor="InfoIcon"
                                remixicon="RiInformationLine"
                              />
                            </InputGroupButton>
                            <Tooltip className="flex items-center gap-2">
                              Used to identify you in the chat. <Kbd>N</Kbd>
                            </Tooltip>
                          </TooltipTrigger>
                        </InputGroupAddon>
                      </InputGroup>
                    </Field>
                    <FieldSeparator />
                    <Field
                      orientation="responsive"
                      className="@md/field-group:flex-col @2xl/field-group:flex-row"
                    >
                      <FieldContent>
                        <FieldLabel htmlFor="about">{t("visitor.moreAboutYou")}</FieldLabel>
                        <FieldDescription>
                          Tell us more about yourself. This will be used to help
                          us personalize your experience.
                        </FieldDescription>
                      </FieldContent>
                      <Textarea
                        id="about"
                        placeholder="I'm a software engineer..."
                        className="min-h-[120px] @md/field-group:min-w-full @2xl/field-group:min-w-[300px]"
                      />
                    </Field>
                    <FieldSeparator />
                    <FieldLabel>
                      <Field orientation="horizontal">
                        <FieldContent>
                          <FieldLabel htmlFor="customization">
                            {t("examples.phrase.p100")}
                          </FieldLabel>
                          <FieldDescription>
                            {t("examples.phrase.p100")} to make ChatGPT more
                            personalized.
                          </FieldDescription>
                        </FieldContent>
                        <Switch id="customization" defaultSelected />
                      </Field>
                    </FieldLabel>
                  </FieldGroup>
                </TabsContent>
                <TabsContent id="security">
                  <FieldGroup>
                    <Field orientation="horizontal">
                      <FieldContent>
                        <FieldLabel htmlFor="2fa">
                          {t("examples.field.multiFactorAuthentication")}
                        </FieldLabel>
                        <FieldDescription>
                          Enable multi-factor authentication to secure your
                          account. If you do not have a two-factor
                          authentication device, you can use a one-time code
                          sent to your email.
                        </FieldDescription>
                      </FieldContent>
                      <Switch id="2fa" />
                    </Field>
                    <FieldSeparator />
                    <Field orientation="horizontal">
                      <FieldContent>
                        <FieldTitle>{t("examples.logOut")}</FieldTitle>
                        <FieldDescription>
                          {t("examples.phrase.p101")}
                        </FieldDescription>
                      </FieldContent>
                      <Button variant="outline" size="sm">
                        Log Out
                      </Button>
                    </Field>
                    <FieldSeparator />
                    <Field orientation="horizontal">
                      <FieldContent>
                        <FieldTitle>Log out of all devices</FieldTitle>
                        <FieldDescription>
                          This will log you out of all devices, including the
                          current session. It may take up to 30 minutes for the
                          changes to take effect.
                        </FieldDescription>
                      </FieldContent>
                      <Button variant="outline" size="sm">
                        {t("examples.phrase.p102")}
                      </Button>
                    </Field>
                  </FieldGroup>
                </TabsContent>
              </div>
            </Tabs>
          </div>
        </Dialog>
      </DialogTrigger>
    </Example>
  )
}
