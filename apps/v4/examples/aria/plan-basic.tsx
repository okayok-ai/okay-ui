"use client"

import { useCopy } from "@/lib/i18n/use-copy"

import {
  CircleCheckIcon,
  CircleDotIcon,
  CircleIcon,
  RouteIcon,
} from "lucide-react"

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

const steps: { title: string; status: "done" | "running" | "pending" }[] = [
  { title: "Install @base-ui/react", status: "done" },
  { title: "Replace the Radix imports", status: "done" },
  { title: "Rename asChild to render", status: "running" },
  { title: "Update the data-state selectors", status: "pending" },
  { title: "Run the type checker", status: "pending" },
]

export function PlanBasic() {
  const { t } = useTranslations()
  const copyText = useCopy()
  const done = steps.filter((step) => step.status === "done").length

  return (
    <Trace className="max-w-sm">
      <TraceCollapsible defaultExpanded>
        <TraceCollapsibleTrigger>
          <TraceLine status="running">
            <TraceIcon>
              <RouteIcon />
            </TraceIcon>
            <TraceTitle>{t("examples.plan.migrateTitle")}</TraceTitle>
            <TraceDescription>
              {fillMessage(t("examples.plan.stepsProgress"), {
                done: String(done),
                total: String(steps.length),
              })}
            </TraceDescription>
          </TraceLine>
        </TraceCollapsibleTrigger>
        <TraceCollapsibleContent>
          <Trace>
            {steps.map((step) => (
              <TraceLine
                key={step.title}
                status={step.status === "done" ? undefined : step.status}
              >
                <TraceIcon>
                  {step.status === "done" ? (
                    <CircleCheckIcon />
                  ) : step.status === "running" ? (
                    <CircleDotIcon />
                  ) : (
                    <CircleIcon />
                  )}
                </TraceIcon>
                <TraceTitle>{copyText(step.title)}</TraceTitle>
              </TraceLine>
            ))}
          </Trace>
        </TraceCollapsibleContent>
      </TraceCollapsible>
    </Trace>
  )
}
