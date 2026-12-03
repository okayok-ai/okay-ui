"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Search } from "lucide-react"

import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/styles/radix-nova/ui/input-group"

export function InputGroupDemo() {
  const { t } = useTranslations()
  return (
    <InputGroup className="max-w-xs">
      <InputGroupInput placeholder={t("command.search")} />
      <InputGroupAddon>
        <Search />
      </InputGroupAddon>
      <InputGroupAddon align="inline-end">{t("visitor.label12Results")}</InputGroupAddon>
    </InputGroup>
  )
}
