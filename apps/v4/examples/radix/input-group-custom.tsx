"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import TextareaAutosize from "react-textarea-autosize"

import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
} from "@/styles/radix-nova/ui/input-group"

export default function InputGroupCustom() {
  const { t } = useTranslations()

  return (
    <div className="grid w-full max-w-sm gap-6">
      <InputGroup>
        <TextareaAutosize
          data-slot="input-group-control"
          className="flex field-sizing-content min-h-16 w-full resize-none rounded-md bg-transparent px-3 py-2.5 text-base transition-[color,box-shadow] outline-none md:text-sm"
          placeholder={t("examples.inputGroup.autoresizeTextarea")}
        />
        <InputGroupAddon align="block-end">
          <InputGroupButton className="ml-auto" size="sm" variant="default">
            {t("examples.submit")}</InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </div>
  )
}
