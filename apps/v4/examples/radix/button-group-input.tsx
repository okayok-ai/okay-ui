"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { SearchIcon } from "lucide-react"

import { Button } from "@/styles/radix-nova/ui/button"
import { ButtonGroup } from "@/styles/radix-nova/ui/button-group"
import { Input } from "@/styles/radix-nova/ui/input"

export default function ButtonGroupInput() {
  const { t } = useTranslations()
  return (
    <ButtonGroup>
      <Input placeholder={t("command.search")} />
      <Button variant="outline" aria-label={t("create.search")}>
        <SearchIcon />
      </Button>
    </ButtonGroup>
  )
}
