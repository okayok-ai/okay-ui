"use client"

import { useTranslations } from "@/lib/i18n/use-translations"


import { useCopy } from "@/lib/i18n/use-copy"
import { Button } from "@/registry/bases/ui-sdk/ui/button"
import { Card, CardContent } from "@/registry/bases/ui-sdk/ui/card"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/registry/bases/ui-sdk/ui/empty"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/registry/bases/ui-sdk/ui/input-group"
import { Kbd } from "@/registry/bases/ui-sdk/ui/kbd"
import { IconPlaceholder } from "@/app/(create)/components/icon-placeholder"

export function NotFound() {
  const { t } = useTranslations()

  const copyText = useCopy()

  return (
    <Card>
      <CardContent>
        <Empty className="h-72">
          <EmptyHeader>
            <EmptyTitle>{copyText("404 - Not Found")}</EmptyTitle>
            <EmptyDescription>
              {copyText("The page you're looking for doesn't exist. Try searching for what you need below.")} </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <InputGroup className="w-3/4">
              <InputGroupInput placeholder={copyText("Try searching for pages...")} />
              <InputGroupAddon>
                <IconPlaceholder
                  lucide="SearchIcon"
                  tabler="IconSearch"
                  hugeicons="Search01Icon"
                  phosphor="MagnifyingGlassIcon"
                  remixicon="RiSearchLine"
                />
              </InputGroupAddon>
              <InputGroupAddon align="inline-end">
                <Kbd>/</Kbd>
              </InputGroupAddon>
            </InputGroup>
            <Button variant="link">{copyText("Go to homepage")}</Button>
          </EmptyContent>
        </Empty>
      </CardContent>
    </Card>
  )
}
