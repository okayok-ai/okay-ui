"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import * as React from "react"
import {
  CalculatorIcon,
  CalendarIcon,
  CreditCardIcon,
  SettingsIcon,
  SmileIcon,
  UserIcon,
} from "lucide-react"

import { Button } from "@/styles/radix-nova/ui/button"
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/styles/radix-nova/ui/command"

export function CommandWithGroups() {
  const { t } = useTranslations()

  const [open, setOpen] = React.useState(false)

  return (
    <div className="flex flex-col gap-4">
      <Button onClick={() => setOpen(true)} variant="outline" className="w-fit">
        {t("examples.openMenuCapital")}</Button>
      <CommandDialog open={open} onOpenChange={setOpen}>
        <Command>
          <CommandInput placeholder={t("examples.command.typeCommandSearch")} />
          <CommandList>
            <CommandEmpty>{t("command.noResults")}</CommandEmpty>
            <CommandGroup heading={t("examples.command.suggestions")}>
              <CommandItem>
                <CalendarIcon />
                <span>{t("examples.calendar")}</span>
              </CommandItem>
              <CommandItem>
                <SmileIcon />
                <span>{t("examples.searchEmoji")}</span>
              </CommandItem>
              <CommandItem>
                <CalculatorIcon />
                <span>{t("examples.calculator")}</span>
              </CommandItem>
            </CommandGroup>
            <CommandSeparator />
            <CommandGroup heading={t("examples.settings")}>
              <CommandItem>
                <UserIcon />
                <span>{t("examples.profile")}</span>
                <CommandShortcut>⌘P</CommandShortcut>
              </CommandItem>
              <CommandItem>
                <CreditCardIcon />
                <span>{t("examples.billing")}</span>
                <CommandShortcut>⌘B</CommandShortcut>
              </CommandItem>
              <CommandItem>
                <SettingsIcon />
                <span>{t("examples.settings")}</span>
                <CommandShortcut>⌘S</CommandShortcut>
              </CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </CommandDialog>
    </div>
  )
}
