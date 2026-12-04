"use client"

import { CheckIcon, FlaskConicalIcon, XIcon } from "lucide-react"

import { fillMessage } from "@/lib/i18n/messages"
import { useTranslations } from "@/lib/i18n/use-translations"
import { CodeBlock, CodeBlockContent } from "@/styles/aria-rhea/ui/code-block"
import {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "@/styles/aria-rhea/ui/trace"

const tests: { name: string; nameKey: string; error?: string }[] = [
  {
    name: "formats a price in USD",
    nameKey: "examples.testResults.formatsPriceUsd",
  },
  {
    name: "formats a price in EUR",
    nameKey: "examples.testResults.formatsPriceEur",
  },
  {
    name: "rounds to two decimals",
    nameKey: "examples.testResults.roundsToTwoDecimals",
    error: `Expected "$10.13", received "$10.125"

  at Object.<anonymous> (src/format-price.test.ts:31:18)`,
  },
  {
    name: "formats zero as free",
    nameKey: "examples.testResults.formatsZeroAsFree",
  },
  {
    name: "rejects a negative price",
    nameKey: "examples.testResults.rejectsNegativePrice",
  },
]

const failed = tests.filter((test) => test.error).length

export function TestResultsBasic() {
  const { t } = useTranslations()
  return (
    <Trace className="max-w-sm">
      <TraceCollapsible defaultExpanded>
        <TraceCollapsibleTrigger>
          <TraceLine status="error">
            <TraceIcon>
              <FlaskConicalIcon />
            </TraceIcon>
            <TraceTitle>
              {fillMessage(t("examples.testResults.summary"), {
                count: tests.length,
                failed,
              })}
            </TraceTitle>
          </TraceLine>
        </TraceCollapsibleTrigger>
        <TraceCollapsibleContent>
          <Trace>
            {tests.map((test) =>
              test.error ? (
                <TraceCollapsible key={test.name} defaultExpanded>
                  <TraceCollapsibleTrigger>
                    <TraceLine status="error">
                      <TraceIcon>
                        <XIcon />
                      </TraceIcon>
                      <TraceTitle>{t(test.nameKey)}</TraceTitle>
                    </TraceLine>
                  </TraceCollapsibleTrigger>
                  <TraceCollapsibleContent>
                    <CodeBlock size="sm">
                      <CodeBlockContent wrap className="max-h-64">
                        {test.error}
                      </CodeBlockContent>
                    </CodeBlock>
                  </TraceCollapsibleContent>
                </TraceCollapsible>
              ) : (
                <TraceLine key={test.name}>
                  <TraceIcon>
                    <CheckIcon />
                  </TraceIcon>
                  <TraceTitle>{t(test.nameKey)}</TraceTitle>
                </TraceLine>
              )
            )}
          </Trace>
        </TraceCollapsibleContent>
      </TraceCollapsible>
    </Trace>
  )
}
