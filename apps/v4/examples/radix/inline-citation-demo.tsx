"use client"

import { useCopy } from "@/lib/i18n/use-copy"
import { useTranslations } from "@/lib/i18n/use-translations"
import { Button } from "@/styles/radix-rhea/ui/button"
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/styles/radix-rhea/ui/hover-card"

type Source = {
  url: string
  title: string
  description: string
}

const sources = {
  streaming: {
    url: "https://nextjs.org/docs/app/getting-started/linking-and-navigating#streaming",
    title: "Linking and Navigating",
    description: "How the App Router streams a route to the browser.",
  },
  suspense: {
    url: "https://react.dev/reference/react/Suspense",
    title: "<Suspense>",
    description: "Display a fallback until its children have finished loading.",
  },
  serverComponents: {
    url: "https://react.dev/reference/rsc/server-components",
    title: "Server Components",
    description: "Components that render ahead of time, on the server.",
  },
  loading: {
    url: "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    title: "loading.js",
    description: "Show an instant loading state for a route segment.",
  },
  chunked: {
    url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Transfer-Encoding",
    title: "Transfer-Encoding",
    description: "Send a response as a series of chunks.",
  },
} satisfies Record<string, Source>

function hostname(url: string) {
  return new URL(url).hostname.replace(/^www\./, "")
}

function Citation({ source }: { source: Source }) {
  const { t } = useTranslations()
  const copyText = useCopy()

  const host = hostname(source.url)

  return (
    <HoverCard openDelay={10} closeDelay={100}>
      <HoverCardTrigger asChild>
        <Button variant="secondary" size="xs">
          {host}
        </Button>
      </HoverCardTrigger>
      <HoverCardContent className="flex w-64 flex-col gap-1">
        <div className="font-medium">{copyText(source.title)}</div>
        <p className="text-muted-foreground">{copyText(source.description)}</p>
        <a
          href={source.url}
          target="_blank"
          rel="noreferrer"
          className="text-xs text-muted-foreground underline-offset-4 hover:underline"
        >
          {host}
          <span className="sr-only"> {t("examples.opensInNewTab")}</span>
        </a>
      </HoverCardContent>
    </HoverCard>
  )
}

export function InlineCitationDemo() {
  const { t } = useTranslations()

  return (
    <div className="mx-auto flex max-w-sm flex-col gap-3 py-6 text-sm leading-relaxed">
      <p>
        {t("visitor.nextJsStreamsARouteIn")}{" "}
        <Citation source={sources.streaming} />
      </p>
      <p>
        {t("examples.citation.suspenseParagraph")}{" "}
        <Citation source={sources.suspense} />{" "}
        {t("examples.citation.serverComponentsParagraph")}{" "}
        <Citation source={sources.serverComponents} />
      </p>
      <p>
        {t("examples.citation.loadingParagraph")}{" "}
        <Citation source={sources.loading} />{" "}
        {t("examples.citation.chunkedParagraph")}{" "}
        <Citation source={sources.chunked} />
      </p>
    </div>
  )
}
