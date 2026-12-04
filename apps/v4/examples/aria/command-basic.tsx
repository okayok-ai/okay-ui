"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import * as React from "react"

import { Button } from "@/styles/aria-nova/ui/button"
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/styles/aria-nova/ui/command"

export function CommandBasic() {
  const { t } = useTranslations()

  const [open, setOpen] = React.useState(false)

  return (
    <div className="flex flex-col gap-4">
      <Button onClick={() => setOpen(true)} variant="outline" className="w-fit">
        {t("examples.openMenuCapital")}</Button>
      <CommandDialog open={open} onOpenChange={setOpen}>
        <Command>
          <CommandInput placeholder={t("examples.command.typeCommandSearch")} />
          <CommandList
            renderEmptyState={() => (
              <CommandEmpty>{t("command.noResults")}</CommandEmpty>
            )}
          >
            <CommandGroup heading={t("examples.command.suggestions")}>
              <CommandItem>{t("examples.calendar")}</CommandItem>
              <CommandItem>{t("examples.searchEmoji")}</CommandItem>
              <CommandItem>{t("examples.calculator")}</CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </CommandDialog>
    </div>
  )
}
