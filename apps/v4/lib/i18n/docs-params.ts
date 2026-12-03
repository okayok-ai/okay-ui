/** One static path per slug. Locales share `/docs` URLs, so language copies collapse. */
export function uniqueSlugParams(pages: { slugs: string[] }[]) {
  const seen = new Set<string>()
  const params: { slug: string[] }[] = []

  for (const page of pages) {
    const key = page.slugs.join("/")
    if (seen.has(key)) {
      continue
    }
    seen.add(key)
    params.push({ slug: page.slugs })
  }

  return params
}
