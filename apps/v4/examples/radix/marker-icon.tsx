"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { BookOpenCheck, GitBranchIcon, SearchIcon } from "lucide-react"

import {
  Marker,
  MarkerContent,
  MarkerIcon,
} from "@/styles/radix-rhea/ui/marker"

export function MarkerIconDemo() {
  const { t } = useTranslations()

  return (
    <div className="flex w-full max-w-sm flex-col gap-12 py-12">
      <Marker>
        <MarkerIcon>
          <GitBranchIcon />
        </MarkerIcon>
        <MarkerContent>{t("examples.marker.switchedNewBranch")}</MarkerContent>
      </Marker>
      <Marker variant="separator">
        <MarkerIcon>
          <SearchIcon />
        </MarkerIcon>
        <MarkerContent>{t("examples.exploredFiles")}</MarkerContent>
      </Marker>
      <Marker className="flex-col">
        <MarkerIcon>
          <BookOpenCheck />
        </MarkerIcon>
        <MarkerContent>{t("examples.marker.syncingCompleted")}</MarkerContent>
      </Marker>
    </div>
  )
}
