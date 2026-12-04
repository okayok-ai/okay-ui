"use client"

import { useCopy } from "@/lib/i18n/use-copy"
import { useTranslations } from "@/lib/i18n/use-translations"
import { ArrowUpRightIcon, ChevronRightIcon, GlobeIcon } from "lucide-react"
import { Button as ButtonPrimitive } from "react-aria-components"

import {
  Dialog,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/styles/aria-rhea/ui/dialog"
import {
  Trace,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "@/styles/aria-rhea/ui/trace"

const results = [
  {
    title: "Caching build outputs",
    url: "https://nextjs.org/docs/app/guides/caching",
  },
  {
    title: "Image optimization reference",
    url: "https://nextjs.org/docs/app/api-reference/components/image",
  },
  {
    title: "Deploy hooks and cache keys",
    url: "https://vercel.com/docs/deploy-hooks",
  },
]

export function TraceDialog() {
  const { t } = useTranslations()
  const copyText = useCopy()

  return (
    <Trace className="max-w-sm">
      <DialogTrigger>
        <ButtonPrimitive>
          <TraceLine>
            <TraceIcon>
              <GlobeIcon />
            </TraceIcon>
            <TraceTitle>{t("examples.trace.searchedWebCacheKeys")}</TraceTitle>
            <TraceIcon>
              <ChevronRightIcon />
            </TraceIcon>
          </TraceLine>
        </ButtonPrimitive>
        <Dialog>
          <DialogHeader>
            <DialogTitle>{t("examples.trace.searchedWebCacheKeys")}</DialogTitle>
            <DialogDescription>
              {t("visitor.threeResultsWereUsedInThe")}
            </DialogDescription>
          </DialogHeader>
          <Trace>
            {results.map((result) => (
              <a
                key={result.url}
                href={result.url}
                target="_blank"
                rel="noreferrer"
              >
                <TraceLine>
                  <TraceIcon>
                    <GlobeIcon />
                  </TraceIcon>
                  <TraceTitle>
                    {copyText(result.title)}
                    <span className="sr-only"> {t("examples.opensInNewTab")}</span>
                  </TraceTitle>
                  <TraceIcon>
                    <ArrowUpRightIcon />
                  </TraceIcon>
                </TraceLine>
              </a>
            ))}
          </Trace>
        </Dialog>
      </DialogTrigger>
    </Trace>
  )
}
