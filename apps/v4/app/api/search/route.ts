import { createFromSource } from "fumadocs-core/search/server"

import { source } from "@/lib/source"

// Orama has no Chinese stemmer. The zh index still stores Chinese pages;
// "english" only keeps index creation from rejecting the locale code.
export const { GET } = createFromSource(source, {
  localeMap: {
    en: "english",
    zh: "english",
  },
})
