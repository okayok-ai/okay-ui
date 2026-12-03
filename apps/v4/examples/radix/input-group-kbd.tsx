"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { SearchIcon } from "lucide-react"

import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/styles/radix-nova/ui/input-group"
import { Kbd } from "@/styles/radix-nova/ui/kbd"

export function InputGroupKbd() {
  const { t } = useTranslations()
  return (
    <InputGroup className="max-w-sm">
      <InputGroupInput placeholder={t("command.search")} />
      <InputGroupAddon>
        <SearchIcon className="text-muted-foreground" />
      </InputGroupAddon>
      <InputGroupAddon align="inline-end">
        <Kbd>⌘K</Kbd>
      </InputGroupAddon>
    </InputGroup>
  )
}
