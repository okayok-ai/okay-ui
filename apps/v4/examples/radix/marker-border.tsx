"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { FileTextIcon, GitBranchIcon, SearchIcon } from "lucide-react"

import {
  Marker,
  MarkerContent,
  MarkerIcon,
} from "@/styles/radix-rhea/ui/marker"

export function MarkerBorderDemo() {
  const { t } = useTranslations()
  return (
    <div className="flex w-full max-w-sm flex-col gap-3 py-12">
      <Marker variant="border">
        <MarkerIcon>
          <GitBranchIcon />
        </MarkerIcon>
        <MarkerContent>{t("examples.p2a918ad8")}</MarkerContent>
      </Marker>
      <Marker variant="border">
        <MarkerIcon>
          <SearchIcon />
        </MarkerIcon>
        <MarkerContent>{t("examples.p715a3cdd")}</MarkerContent>
      </Marker>
      <Marker variant="border">
        <MarkerIcon>
          <FileTextIcon />
        </MarkerIcon>
        <MarkerContent>{t("examples.p885bff54")}</MarkerContent>
      </Marker>
    </div>
  )
}
