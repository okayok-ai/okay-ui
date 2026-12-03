"use client"

import { useRouter } from "next/navigation"

import {
  isLocale,
  LOCALE_COOKIE,
  LOCALE_OPTIONS,
  type Locale,
} from "@/lib/i18n/locales"
import { useTranslations } from "@/lib/i18n/use-translations"
import { useLocale } from "@/components/locale-provider"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/registry/new-york-v4/ui/select"

const ONE_YEAR_SECONDS = 60 * 60 * 24 * 365

/** Persist the choice, then refresh so server components read the new cookie. */
function writeLocaleCookie(locale: Locale) {
  document.cookie = `${LOCALE_COOKIE}=${locale}; Path=/; Max-Age=${ONE_YEAR_SECONDS}; SameSite=Lax`
}

export function LocaleSwitcher() {
  const locale = useLocale()
  const { t } = useTranslations()
  const router = useRouter()

  function onLocaleChange(next: string) {
    if (!isLocale(next) || next === locale) {
      return
    }
    writeLocaleCookie(next)
    router.refresh()
  }

  return (
    <Select value={locale} onValueChange={onLocaleChange}>
      <SelectTrigger
        size="sm"
        aria-label={t("visitor.language")}
        className="h-8 w-fit border-transparent bg-transparent px-2 shadow-none hover:bg-muted dark:bg-transparent dark:hover:bg-muted"
      >
        <SelectValue />
      </SelectTrigger>
      <SelectContent align="end" position="popper">
        {LOCALE_OPTIONS.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
