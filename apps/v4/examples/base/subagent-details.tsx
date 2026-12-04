"use client"

import { CircleCheckIcon } from "lucide-react"

import { fillMessage } from "@/lib/i18n/messages"
import { useTranslations } from "@/lib/i18n/use-translations"
import { Badge } from "@/styles/base-rhea/ui/badge"
import {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceDescription,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "@/styles/base-rhea/ui/trace"

export function SubagentDetails() {
  const { t } = useTranslations()
  return (
    <Trace className="max-w-sm">
      <TraceCollapsible defaultOpen>
        <TraceCollapsibleTrigger>
          <TraceLine>
            <TraceIcon>
              <CircleCheckIcon />
            </TraceIcon>
            <TraceTitle>
              {t("examples.subagent.ranTheResearchAgent")}
            </TraceTitle>
            <TraceDescription>48s</TraceDescription>
          </TraceLine>
        </TraceCollapsibleTrigger>
        <TraceCollapsibleContent keepMounted className="flex flex-col gap-3">
          <div className="flex flex-wrap gap-1.5">
            <Badge variant="secondary">anthropic/claude-sonnet-4.5</Badge>
            <Badge variant="outline" className="font-mono">
              runCommand
            </Badge>
          </div>
          <p>{t("examples.subagent.findOutWhyImage")}</p>
          <Trace>
            <TraceLine>
              <TraceIcon>
                <CircleCheckIcon />
              </TraceIcon>
              <TraceTitle>{t("examples.subagent.ranGrepRnCache")}</TraceTitle>
            </TraceLine>
            <TraceLine>
              <TraceIcon>
                <CircleCheckIcon />
              </TraceIcon>
              <TraceTitle>
                {fillMessage(t("examples.trace.ranCommand"), {
                  command: "sed -n 13,15p scripts/optimize-images.ts",
                })}
              </TraceTitle>
            </TraceLine>
          </Trace>
          <p>{t("examples.subagent.cacheKeyedCommitSha")}</p>
        </TraceCollapsibleContent>
      </TraceCollapsible>
    </Trace>
  )
}
