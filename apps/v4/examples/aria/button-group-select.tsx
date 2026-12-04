"use client"

import { useTranslations } from "@/lib/i18n/use-translations"

import * as React from "react"
import { ArrowRightIcon } from "lucide-react"

import { Button } from "@/styles/aria-nova/ui/button"
import { ButtonGroup } from "@/styles/aria-nova/ui/button-group"
import { Input } from "@/styles/aria-nova/ui/input"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
} from "@/styles/aria-nova/ui/select"

export default function ButtonGroupSelect() {
  const { t } = useTranslations()
  const [currency, setCurrency] = React.useState("$")
  const currencies = [
    { label: t("examples.currency.usDollar"), value: "$" },
    { label: t("examples.currency.euro"), value: "€" },
    { label: t("examples.currency.britishPound"), value: "£" },
  ]

  return (
    <ButtonGroup>
      <ButtonGroup>
        <Select
          value={currency}
          onChange={(value) => setCurrency(value as string)}
        >
          <SelectTrigger className="font-mono">{currency}</SelectTrigger>
          <SelectContent placement="bottom start">
            <SelectGroup>
              {currencies.map((item) => (
                <SelectItem key={item.value} id={item.value}>
                  {item.value}{" "}
                  <span className="text-muted-foreground">{item.label}</span>
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
        <Input placeholder="10.00" pattern="[0-9]*" />
      </ButtonGroup>
      <ButtonGroup>
        <Button aria-label={t("examples.send")} size="icon" variant="outline">
          <ArrowRightIcon />
        </Button>
      </ButtonGroup>
    </ButtonGroup>
  )
}
