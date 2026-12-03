"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { GitBranchIcon } from "lucide-react"

import {
  Trace,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "@/styles/radix-rhea/ui/trace"

export function TraceStatic() {
  const { t } = useTranslations()
  return (
    <Trace className="max-w-sm">
      <TraceLine>
        <TraceIcon>
          <GitBranchIcon />
        </TraceIcon>
        <TraceTitle>{t("examples.trace.createdBranchFixFrozen")}</TraceTitle>
      </TraceLine>
    </Trace>
  )
}
