"use client"

import { useCopy } from "@/lib/i18n/use-copy"

import { CircleCheckIcon, CircleIcon, RouteIcon } from "lucide-react"

import { useTranslations } from "@/lib/i18n/use-translations"
import { fillMessage } from "@/lib/i18n/messages"
import {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceDescription,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "@/styles/aria-rhea/ui/trace"

const steps = [
  "Add a dark variant to the theme tokens",
  "Read the theme from a cookie on the server",
  "Add a toggle to the settings page",
  "Check contrast on the charts",
]

export function PlanDescription() {
  const { t } = useTranslations()
  const copyText = useCopy()
  return (
    <Trace className="max-w-sm">
      <TraceCollapsible defaultExpanded>
        <TraceCollapsibleTrigger>
          <TraceLine>
            <TraceIcon>
              <RouteIcon />
            </TraceIcon>
            <TraceTitle>{t("examples.plan.traceTitle")}</TraceTitle>
            <TraceDescription>
              {fillMessage(t("examples.plan.stepsProgress"), {
                done: "1",
                total: String(steps.length),
              })}
            </TraceDescription>
          </TraceLine>
        </TraceCollapsibleTrigger>
        <TraceCollapsibleContent className="flex flex-col gap-3">
          <p>
            {t("visitor.storeTheThemeInACookie")}
          </p>
          <Trace>
            {steps.map((step, index) => (
              <TraceLine key={copyText(step)} status={index > 0 ? "pending" : undefined}>
                <TraceIcon>
                  {index === 0 ? <CircleCheckIcon /> : <CircleIcon />}
                </TraceIcon>
                <TraceTitle>{copyText(step)}</TraceTitle>
              </TraceLine>
            ))}
          </Trace>
        </TraceCollapsibleContent>
      </TraceCollapsible>
    </Trace>
  )
}
