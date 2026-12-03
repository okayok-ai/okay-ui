"use client"

import { Search, X } from "lucide-react"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Field } from "@/styles/base-nova/ui/field"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/styles/base-nova/ui/input-group"

export function SearchDirectory({
  query,
  registriesCount,
  setQuery,
}: {
  query: string
  registriesCount: number
  setQuery: (value: string | null) => void
}) {
  const { t } = useTranslations()

  return (
    <Field>
      <InputGroup>
        <InputGroupAddon>
          <Search />
        </InputGroupAddon>
        <InputGroupInput
          className="h-full"
          placeholder={t("create.search")}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <InputGroupAddon align="inline-end">
          <span className="text-muted-foreground tabular-nums sm:text-xs">
            {registriesCount}{" "}
            {registriesCount === 1
              ? t("directory.registryOne")
              : t("directory.registryMany")}
          </span>
        </InputGroupAddon>
        <InputGroupAddon
          align="inline-end"
          data-disabled={!query.length}
          className="data-[disabled=true]:hidden"
        >
          <InputGroupButton
            aria-label={t("directory.clear")}
            title={t("directory.clear")}
            size="icon-xs"
            onClick={() => setQuery(null)}
          >
            <X />
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </Field>
  )
}
