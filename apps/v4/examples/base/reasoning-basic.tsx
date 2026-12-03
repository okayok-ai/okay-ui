"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { CircleCheckIcon } from "lucide-react"

import {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "@/styles/base-rhea/ui/trace"

export function ReasoningBasic() {
  const { t } = useTranslations()
  return (
    <Trace className="max-w-sm">
      <TraceCollapsible>
        <TraceCollapsibleTrigger>
          <TraceLine>
            <TraceIcon>
              <CircleCheckIcon />
            </TraceIcon>
            <TraceTitle>{t("examples.shared.thought")}</TraceTitle>
          </TraceLine>
        </TraceCollapsibleTrigger>
        <TraceCollapsibleContent className="whitespace-pre-wrap">
          {t("visitor.theDevScriptRunsNextDev")}
        </TraceCollapsibleContent>
      </TraceCollapsible>
    </Trace>
  )
}
