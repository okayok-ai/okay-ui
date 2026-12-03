"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { SearchIcon } from "lucide-react"

import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/styles/radix-nova/ui/empty"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/styles/radix-nova/ui/input-group"
import { Kbd } from "@/styles/radix-nova/ui/kbd"

export default function EmptyInputGroup() {
  const { t } = useTranslations()
  return (
    <Empty>
      <EmptyHeader>
        <EmptyTitle>{t("ui.notFound.notFound404")}</EmptyTitle>
        <EmptyDescription>
          {t("ui.notFound.pageYoureLookingDoesnt")}
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <InputGroup className="sm:w-3/4">
          <InputGroupInput placeholder={t("examples.empty.trySearchingForPages")} />
          <InputGroupAddon>
            <SearchIcon />
          </InputGroupAddon>
          <InputGroupAddon align="inline-end">
            <Kbd>/</Kbd>
          </InputGroupAddon>
        </InputGroup>
        <EmptyDescription>
          {t("visitor.needHelp")} <a href="#">{t("examples.empty.contactSupport")}</a>
        </EmptyDescription>
      </EmptyContent>
    </Empty>
  )
}
