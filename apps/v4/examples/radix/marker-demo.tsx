"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { GitBranchIcon, SearchIcon } from "lucide-react"

import {
  Marker,
  MarkerContent,
  MarkerIcon,
} from "@/styles/radix-rhea/ui/marker"
import { Spinner } from "@/styles/radix-rhea/ui/spinner"

export function MarkerDemo() {
  const { t } = useTranslations()

  return (
    <div className="flex w-full max-w-sm flex-col gap-8 py-12">
      <Marker>
        <MarkerIcon>
          <GitBranchIcon />
        </MarkerIcon>
        <MarkerContent>{t("examples.marker.switchedNewBranch")}</MarkerContent>
      </Marker>
      <Marker role="status">
        <MarkerIcon>
          <Spinner />
        </MarkerIcon>
        <MarkerContent className="shimmer">{t("examples.thinking")}</MarkerContent>
      </Marker>
      <Marker variant="separator">
        <MarkerContent>{t("examples.marker.conversationCompacted")}</MarkerContent>
      </Marker>
      <Marker>
        <MarkerIcon>
          <SearchIcon />
        </MarkerIcon>
        <MarkerContent>{t("examples.exploredFiles")}</MarkerContent>
      </Marker>
    </div>
  )
}
