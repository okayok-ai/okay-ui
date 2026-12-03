"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { FileTextIcon, SearchIcon, TerminalIcon } from "lucide-react"

import {
  Trace,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "@/styles/radix-rhea/ui/trace"

export function TraceGroupDemo() {
  const { t } = useTranslations()

  return (
    <Trace className="max-w-sm">
      <TraceLine>
        <TraceIcon>
          <SearchIcon />
        </TraceIcon>
        <TraceTitle>{t("examples.trace.searchedMinimumReleaseAge")}</TraceTitle>
      </TraceLine>
      <TraceLine>
        <TraceIcon>
          <FileTextIcon />
        </TraceIcon>
        <TraceTitle>{t("examples.trace.readPnpmWorkspaceYaml")}</TraceTitle>
      </TraceLine>
      <TraceLine>
        <TraceIcon>
          <TerminalIcon />
        </TraceIcon>
        <TraceTitle>{t("examples.ranPnpm")}</TraceTitle>
      </TraceLine>
    </Trace>
  )
}
