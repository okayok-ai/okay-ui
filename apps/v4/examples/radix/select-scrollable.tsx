"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/styles/radix-nova/ui/select"

export function SelectScrollable() {
  const { t } = useTranslations()
  return (
    <Select>
      <SelectTrigger className="w-full max-w-64">
        <SelectValue placeholder={t("examples.p74506255")} />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>{t("examples.p247ce5d5")}</SelectLabel>
          <SelectItem value="est">{t("examples.p180b5e6b")}</SelectItem>
          <SelectItem value="cst">{t("examples.pa7d8fde0")}</SelectItem>
          <SelectItem value="mst">{t("examples.pb35b7feb")}</SelectItem>
          <SelectItem value="pst">{t("examples.pf906ec87")}</SelectItem>
          <SelectItem value="akst">{t("examples.p263a2214")}</SelectItem>
          <SelectItem value="hst">{t("examples.p894f6dec")}</SelectItem>
        </SelectGroup>
        <SelectGroup>
          <SelectLabel>{t("examples.pa1236490")}</SelectLabel>
          <SelectItem value="gmt">{t("examples.pfafd8001")}</SelectItem>
          <SelectItem value="cet">{t("examples.p893f8f4d")}</SelectItem>
          <SelectItem value="eet">{t("examples.p5b7aae37")}</SelectItem>
          <SelectItem value="west">{t("examples.pe70f6577")}</SelectItem>
          <SelectItem value="cat">{t("examples.p6d098fde")}</SelectItem>
          <SelectItem value="eat">{t("examples.p27a4b022")}</SelectItem>
        </SelectGroup>
        <SelectGroup>
          <SelectLabel>{t("examples.pa173e725")}</SelectLabel>
          <SelectItem value="msk">{t("examples.pd1da0079")}</SelectItem>
          <SelectItem value="ist">{t("examples.p915c2105")}</SelectItem>
          <SelectItem value="cst_china">{t("examples.p50bd7fbc")}</SelectItem>
          <SelectItem value="jst">{t("examples.pc5fe3fd4")}</SelectItem>
          <SelectItem value="kst">{t("examples.pcef59597")}</SelectItem>
          <SelectItem value="ist_indonesia">
            Indonesia Central Standard Time
          </SelectItem>
        </SelectGroup>
        <SelectGroup>
          <SelectLabel>{t("examples.pf34cf024")}</SelectLabel>
          <SelectItem value="awst">{t("examples.p303fa255")}</SelectItem>
          <SelectItem value="acst">{t("examples.p16e9853b")}</SelectItem>
          <SelectItem value="aest">{t("examples.pb04669c8")}</SelectItem>
          <SelectItem value="nzst">{t("examples.p4bdce966")}</SelectItem>
          <SelectItem value="fjt">{t("examples.p7f592bbd")}</SelectItem>
        </SelectGroup>
        <SelectGroup>
          <SelectLabel>{t("examples.pb1ffb4c0")}</SelectLabel>
          <SelectItem value="art">{t("examples.p450d0af2")}</SelectItem>
          <SelectItem value="bot">{t("examples.p5abd8626")}</SelectItem>
          <SelectItem value="brt">{t("examples.p0bd3a1db")}</SelectItem>
          <SelectItem value="clt">{t("examples.p0e7b6fa5")}</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}
