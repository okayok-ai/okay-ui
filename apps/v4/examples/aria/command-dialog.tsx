"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import * as React from "react"
import {
  Calculator,
  Calendar,
  CreditCard,
  Settings,
  Smile,
  User,
} from "lucide-react"

import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/styles/aria-nova/ui/command"

export function CommandDialogDemo() {
  const { t } = useTranslations()

  const [open, setOpen] = React.useState(false)

  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "j" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setOpen((open) => !open)
      }
    }

    document.addEventListener("keydown", down)
    return () => document.removeEventListener("keydown", down)
  }, [])

  return (
    <>
      <p className="text-sm text-muted-foreground">
        {t("examples.command.press")}{" "}
        <kbd className="pointer-events-none inline-flex h-5 items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground opacity-100 select-none">
          <span className="text-xs">⌘</span>J
        </kbd>
      </p>
      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput placeholder={t("examples.command.typeCommandSearch")} />
        <CommandList
          renderEmptyState={() => (
            <CommandEmpty>{t("command.noResults")}</CommandEmpty>
          )}
        >
          <CommandGroup heading={t("examples.command.suggestions")}>
            <CommandItem textValue="Calendar">
              <Calendar />
              <span>{t("examples.calendar")}</span>
            </CommandItem>
            <CommandItem textValue="Search Emoji">
              <Smile />
              <span>{t("examples.searchEmoji")}</span>
            </CommandItem>
            <CommandItem textValue="Calculator">
              <Calculator />
              <span>{t("examples.calculator")}</span>
            </CommandItem>
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading={t("examples.settings")}>
            <CommandItem textValue="Profile">
              <User />
              <span>{t("examples.profile")}</span>
              <CommandShortcut>⌘P</CommandShortcut>
            </CommandItem>
            <CommandItem textValue="Billing">
              <CreditCard />
              <span>{t("examples.billing")}</span>
              <CommandShortcut>⌘B</CommandShortcut>
            </CommandItem>
            <CommandItem textValue="Settings">
              <Settings />
              <span>{t("examples.settings")}</span>
              <CommandShortcut>⌘S</CommandShortcut>
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </>
  )
}
