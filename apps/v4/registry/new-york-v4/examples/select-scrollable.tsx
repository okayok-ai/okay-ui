"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import * as React from "react"

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/registry/new-york-v4/ui/select"

export default function SelectScrollable() {
  const { t } = useTranslations()

  return (
    <Select>
      <SelectTrigger className="w-[280px]">
        <SelectValue placeholder="Select a timezone" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>{t("examples.select.northAmerica")}</SelectLabel>
          <SelectItem value="est">{t("visitor.easternStandardTimeEst")}</SelectItem>
          <SelectItem value="cst">{t("visitor.centralStandardTimeCst")}</SelectItem>
          <SelectItem value="mst">{t("visitor.mountainStandardTimeMst")}</SelectItem>
          <SelectItem value="pst">{t("visitor.pacificStandardTimePst")}</SelectItem>
          <SelectItem value="akst">{t("visitor.alaskaStandardTimeAkst")}</SelectItem>
          <SelectItem value="hst">{t("visitor.hawaiiStandardTimeHst")}</SelectItem>
        </SelectGroup>
        <SelectGroup>
          <SelectLabel>{t("examples.select.europeAndAfrica")}</SelectLabel>
          <SelectItem value="gmt">{t("visitor.greenwichMeanTimeGmt")}</SelectItem>
          <SelectItem value="cet">{t("visitor.centralEuropeanTimeCet")}</SelectItem>
          <SelectItem value="eet">{t("visitor.easternEuropeanTimeEet")}</SelectItem>
          <SelectItem value="west">
            {t("visitor.westernEuropeanSummerTimeWest")}
          </SelectItem>
          <SelectItem value="cat">{t("visitor.centralAfricaTimeCat")}</SelectItem>
          <SelectItem value="eat">{t("visitor.eastAfricaTimeEat")}</SelectItem>
        </SelectGroup>
        <SelectGroup>
          <SelectLabel>{t("examples.select.asia")}</SelectLabel>
          <SelectItem value="msk">{t("visitor.moscowTimeMsk")}</SelectItem>
          <SelectItem value="ist">{t("visitor.indiaStandardTimeIst")}</SelectItem>
          <SelectItem value="cst_china">{t("visitor.chinaStandardTimeCst")}</SelectItem>
          <SelectItem value="jst">{t("visitor.japanStandardTimeJst")}</SelectItem>
          <SelectItem value="kst">{t("visitor.koreaStandardTimeKst")}</SelectItem>
          <SelectItem value="ist_indonesia">
            {t("visitor.indonesiaCentralStandardTimeWita")}
          </SelectItem>
        </SelectGroup>
        <SelectGroup>
          <SelectLabel>{t("examples.select.australiaAndPacific")}</SelectLabel>
          <SelectItem value="awst">
            {t("visitor.australianWesternStandardTimeAwst")}
          </SelectItem>
          <SelectItem value="acst">
            {t("visitor.australianCentralStandardTimeAcst")}
          </SelectItem>
          <SelectItem value="aest">
            {t("visitor.australianEasternStandardTimeAest")}
          </SelectItem>
          <SelectItem value="nzst">{t("visitor.newZealandStandardTimeNzst")}</SelectItem>
          <SelectItem value="fjt">{t("visitor.fijiTimeFjt")}</SelectItem>
        </SelectGroup>
        <SelectGroup>
          <SelectLabel>{t("examples.select.southAmerica")}</SelectLabel>
          <SelectItem value="art">{t("visitor.argentinaTimeArt")}</SelectItem>
          <SelectItem value="bot">{t("visitor.boliviaTimeBot")}</SelectItem>
          <SelectItem value="brt">{t("visitor.brasiliaTimeBrt")}</SelectItem>
          <SelectItem value="clt">{t("visitor.chileStandardTimeClt")}</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}
