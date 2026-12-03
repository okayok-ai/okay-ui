"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import {
  ArrowRight02Icon,
  ArrowUp01Icon,
  Search01Icon,
} from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/styles/base-rhea/ui/alert-dialog"
import { Badge } from "@/styles/base-rhea/ui/badge"
import { Button } from "@/styles/base-rhea/ui/button"
import { ButtonGroup } from "@/styles/base-rhea/ui/button-group"
import { Card, CardContent } from "@/styles/base-rhea/ui/card"
import { Checkbox } from "@/styles/base-rhea/ui/checkbox"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/styles/base-rhea/ui/dropdown-menu"
import { Field, FieldGroup } from "@/styles/base-rhea/ui/field"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@/styles/base-rhea/ui/input-group"
import { RadioGroup, RadioGroupItem } from "@/styles/base-rhea/ui/radio-group"
import { Switch } from "@/styles/base-rhea/ui/switch"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/styles/base-rhea/ui/tabs"
import { Textarea } from "@/styles/base-rhea/ui/textarea"

export function UIElements() {
  const { t } = useTranslations()
  return (
    <Card className="w-full">
      <CardContent className="flex flex-col gap-6">
        <div className="flex gap-2">
          <Button>
            {t("examples.button")}{" "}
            <HugeiconsIcon
              icon={ArrowRight02Icon}
              strokeWidth={2}
              data-icon="inline-end"
            />
          </Button>
          <Button variant="secondary">{t("examples.secondary")}</Button>
          <Button variant="outline">{t("examples.outline")}</Button>
        </div>
        <FieldGroup>
          <Field>
            <InputGroup>
              <InputGroupInput placeholder={t("examples.name")} />
              <InputGroupAddon align="inline-end">
                <InputGroupText>
                  <HugeiconsIcon icon={Search01Icon} strokeWidth={2} />
                </InputGroupText>
              </InputGroupAddon>
            </InputGroup>
          </Field>
          <Field className="flex-1">
            <Textarea placeholder={t("examples.message")} className="resize-none" />
          </Field>
        </FieldGroup>
        <div className="flex items-center gap-2">
          <div className="flex gap-2">
            <Badge>{t("examples.shared.badge")}</Badge>
            <Badge variant="secondary">{t("examples.secondary")}</Badge>
            <Badge variant="outline" className="hidden 4xl:flex">
              {t("examples.outline")}
            </Badge>
          </div>
          <RadioGroup
            defaultValue="apple"
            className="ml-auto flex w-fit gap-3"
            aria-label={t("homeCards.fruitPreference")}
          >
            <RadioGroupItem value="apple" aria-label={t("homeCards.apple")} />
            <RadioGroupItem value="banana" aria-label={t("homeCards.banana")} />
          </RadioGroup>
          <div className="flex gap-3">
            <Checkbox defaultChecked aria-label={t("homeCards.emailAlerts")} />
            <Checkbox
              className="hidden 4xl:flex"
              aria-label={t("homeCards.pushAlerts")}
            />
          </div>
          <Switch
            defaultChecked
            className="flex 4xl:hidden"
            aria-label={t("homeCards.compactNotifications")}
          />
        </div>
        <div className="flex items-center gap-4">
          <AlertDialog>
            <AlertDialogTrigger render={<Button variant="outline" />}>
              <span className="hidden md:flex style-sera:md:hidden">
                {t("homeCards.alertDialog")}
              </span>
              <span className="flex md:hidden style-sera:md:flex">{t("homeCards.dialog")}</span>
            </AlertDialogTrigger>
            <AlertDialogContent size="sm" className="theme-neutral">
              <AlertDialogHeader>
                <AlertDialogTitle>{t("homeCards.allowAccessory")}</AlertDialogTitle>
<AlertDialogDescription>
                  {t("homeCards.allowAccessoryDescription")}
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>{t("homeCards.dontAllow")}</AlertDialogCancel>
                <AlertDialogAction>{t("homeCards.allow")}</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
          <ButtonGroup className="ml-auto">
            <Button variant="outline">
              <span className="style-sera:hidden">{t("examples.shared.buttonGroup")}</span>
              <span className="hidden style-sera:block">{t("examples.shared.group")}</span>
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <Button
                    variant="outline"
                    size="icon"
                    aria-label={t("homeCards.openQuickActions")}
                  />
                }
              >
                <HugeiconsIcon icon={ArrowUp01Icon} strokeWidth={2} />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" side="top" className="w-40">
                <DropdownMenuGroup>
                  <DropdownMenuLabel>{t("homeCards.quickActions")}</DropdownMenuLabel>
                  <DropdownMenuItem>{t("homeCards.muteConversation")}</DropdownMenuItem>
                  <DropdownMenuItem>{t("homeCards.markAsRead")}</DropdownMenuItem>
                  <DropdownMenuItem>{t("homeCards.blockUser")}</DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  <DropdownMenuItem variant="destructive">
                    {t("homeCards.deleteConversation")}
                  </DropdownMenuItem>
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          </ButtonGroup>
          <Switch
            defaultChecked
            className="hidden 4xl:flex"
            aria-label={t("homeCards.advancedSetting")}
          />
        </div>
      </CardContent>
    </Card>
  )
}
