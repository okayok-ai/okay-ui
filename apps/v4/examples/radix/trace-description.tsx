"use client"

import { FilePenIcon, SearchIcon, TerminalIcon } from "lucide-react"

import { fillMessage } from "@/lib/i18n/messages"
import { useTranslations } from "@/lib/i18n/use-translations"
import {
  Trace,
  TraceDescription,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "@/styles/radix-rhea/ui/trace"

export function TraceDescriptionDemo() {
  const { t } = useTranslations()
  return (
    <Trace className="max-w-sm">
      <TraceLine>
        <TraceIcon>
          <FilePenIcon />
        </TraceIcon>
        <TraceTitle>
          {fillMessage(t("examples.trace.editedFile"), {
            path: "components/settings/notification-preferences-form.tsx",
          })}
        </TraceTitle>
        <TraceDescription className="font-mono">+48 −12</TraceDescription>
      </TraceLine>
      <TraceLine>
        <TraceIcon>
          <TerminalIcon />
        </TraceIcon>
        <TraceTitle>{t("examples.trace.ranPnpmTest")}</TraceTitle>
        <TraceDescription>14s</TraceDescription>
      </TraceLine>
      <TraceLine>
        <TraceIcon>
          <SearchIcon />
        </TraceIcon>
        <TraceTitle>{t("examples.trace.searchedForUseChat")}</TraceTitle>
        <TraceDescription>{t("visitor.label8Results")}</TraceDescription>
      </TraceLine>
    </Trace>
  )
}
