"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import {
  Calculator,
  Calendar,
  CreditCard,
  Settings,
  Smile,
  User,
} from "lucide-react"

import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/styles/radix-nova/ui/command"

export function CommandDemo() {
  const { t } = useTranslations()

  return (
    <Command className="max-w-sm rounded-lg border">
      <CommandInput placeholder={t("examples.command.typeCommandSearch")} />
      <CommandList>
        <CommandEmpty>{t("command.noResults")}</CommandEmpty>
        <CommandGroup heading={t("examples.command.suggestions")}>
          <CommandItem>
            <Calendar />
            <span>{t("examples.calendar")}</span>
          </CommandItem>
          <CommandItem>
            <Smile />
            <span>{t("examples.searchEmoji")}</span>
          </CommandItem>
          <CommandItem disabled>
            <Calculator />
            <span>{t("examples.calculator")}</span>
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading={t("examples.settings")}>
          <CommandItem>
            <User />
            <span>{t("examples.profile")}</span>
            <CommandShortcut>⌘P</CommandShortcut>
          </CommandItem>
          <CommandItem>
            <CreditCard />
            <span>{t("examples.billing")}</span>
            <CommandShortcut>⌘B</CommandShortcut>
          </CommandItem>
          <CommandItem>
            <Settings />
            <span>{t("examples.settings")}</span>
            <CommandShortcut>⌘S</CommandShortcut>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  )
}
