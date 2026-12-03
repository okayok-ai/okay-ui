import * as React from "react"
import Link from "next/link"

import { siteConfig } from "@/lib/config"
import { Icons } from "@/components/icons"
import { Button } from "@/registry/new-york-v4/ui/button"
import { Skeleton } from "@/registry/new-york-v4/ui/skeleton"

export function GitHubLink() {
  return (
    <Button asChild size="sm" variant="ghost" className="h-8 shadow-none">
      <Link href={siteConfig.links.github} target="_blank" rel="noreferrer">
        <Icons.gitHub />
        <React.Suspense fallback={<Skeleton className="h-4 w-[42px]" />}>
          <StarsCount />
        </React.Suspense>
      </Link>
    </Button>
  )
}

const GITHUB_REPO_STARS_URL = "https://api.github.com/repos/okayok-ai/okay-ui"

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null
}

/** Star count from the GitHub response. Null when the payload is unusable. */
function readStarCount(value: unknown): number | null {
  if (!isRecord(value)) return null
  const count = value.stargazers_count
  if (typeof count !== "number" || !Number.isFinite(count)) return null
  return count
}

function formatStarCount(count: number): string {
  if (count >= 1000) {
    return `${Math.round(count / 1000)}k`
  }
  return count.toLocaleString()
}

function StarCountFallback() {
  return <Skeleton className="h-4 w-[42px]" />
}

export async function StarsCount() {
  try {
    const data = await fetch(GITHUB_REPO_STARS_URL, {
      next: { revalidate: 86400 },
    })
    if (!data.ok) return <StarCountFallback />

    const count = readStarCount(await data.json())
    if (count === null) return <StarCountFallback />

    return (
      <span className="w-fit text-xs text-muted-foreground tabular-nums">
        {formatStarCount(count)}
      </span>
    )
  } catch {
    // api.github.com timeouts must not fail `next build` prerender of /create.
    return <StarCountFallback />
  }
}
