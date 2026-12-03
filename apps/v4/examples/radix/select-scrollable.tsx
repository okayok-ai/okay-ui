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
        <SelectValue placeholder={t("examples.shared.selectATimezone")} />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>{t("examples.select.northAmerica")}</SelectLabel>
          <SelectItem value="est">{t("examples.select.easternStandardTime")}</SelectItem>
          <SelectItem value="cst">{t("examples.select.centralStandardTime")}</SelectItem>
          <SelectItem value="mst">{t("examples.select.mountainStandardTime")}</SelectItem>
          <SelectItem value="pst">{t("examples.select.pacificStandardTime")}</SelectItem>
          <SelectItem value="akst">{t("examples.select.alaskaStandardTime")}</SelectItem>
          <SelectItem value="hst">{t("examples.select.hawaiiStandardTime")}</SelectItem>
        </SelectGroup>
        <SelectGroup>
          <SelectLabel>{t("examples.select.europeAndAfrica")}</SelectLabel>
          <SelectItem value="gmt">{t("examples.select.greenwichMeanTime")}</SelectItem>
          <SelectItem value="cet">{t("examples.select.centralEuropeanTime")}</SelectItem>
          <SelectItem value="eet">{t("examples.select.easternEuropeanTime")}</SelectItem>
          <SelectItem value="west">{t("examples.select.westernEuropeanSummerTime")}</SelectItem>
          <SelectItem value="cat">{t("examples.select.centralAfricaTime")}</SelectItem>
          <SelectItem value="eat">{t("examples.select.eastAfricaTime")}</SelectItem>
        </SelectGroup>
        <SelectGroup>
          <SelectLabel>{t("examples.select.asia")}</SelectLabel>
          <SelectItem value="msk">{t("examples.select.moscowTime")}</SelectItem>
          <SelectItem value="ist">{t("examples.select.indiaStandardTime")}</SelectItem>
          <SelectItem value="cst_china">{t("examples.select.chinaStandardTime")}</SelectItem>
          <SelectItem value="jst">{t("examples.select.japanStandardTime")}</SelectItem>
          <SelectItem value="kst">{t("examples.select.koreaStandardTime")}</SelectItem>
          <SelectItem value="ist_indonesia">
            {t("visitor.indonesiaCentralStandardTime")}
          </SelectItem>
        </SelectGroup>
        <SelectGroup>
          <SelectLabel>{t("examples.select.australiaAndPacific")}</SelectLabel>
          <SelectItem value="awst">{t("examples.select.australianWesternStandardTime")}</SelectItem>
          <SelectItem value="acst">{t("examples.select.australianCentralStandardTime")}</SelectItem>
          <SelectItem value="aest">{t("examples.select.australianEasternStandardTime")}</SelectItem>
          <SelectItem value="nzst">{t("examples.select.newZealandStandardTime")}</SelectItem>
          <SelectItem value="fjt">{t("examples.select.fijiTime")}</SelectItem>
        </SelectGroup>
        <SelectGroup>
          <SelectLabel>{t("examples.select.southAmerica")}</SelectLabel>
          <SelectItem value="art">{t("examples.select.argentinaTime")}</SelectItem>
          <SelectItem value="bot">{t("examples.select.boliviaTime")}</SelectItem>
          <SelectItem value="brt">{t("examples.select.brasiliaTime")}</SelectItem>
          <SelectItem value="clt">{t("examples.select.chileStandardTime")}</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}
