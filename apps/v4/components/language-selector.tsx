"use client"

import * as React from "react"
import { cn } from "cn"

import { useLocale } from "@/components/locale-provider"
import { useTranslations } from "@/lib/i18n/use-translations"

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/styles/base-nova/ui/select"

export type Language = "en" | "zh" | "ar" | "he"

export type Direction = "ltr" | "rtl"

export type Translations<
  T extends Record<string, string> = Record<string, string>,
> = Record<
  Language,
  {
    dir: Direction
    locale?: string
    values: T
  }
>

const languageOptionKeys = {
  en: "visitor.languageOptionEn",
  zh: "visitor.languageOptionZh",
  ar: "visitor.languageOptionAr",
  he: "visitor.languageOptionHe",
} as const satisfies Record<Language, string>

type LanguageContextType = {
  language: Language
  setLanguage: (language: Language) => void
}

const LanguageContext = React.createContext<LanguageContextType | undefined>(
  undefined
)

export function LanguageProvider({
  children,
  defaultLanguage = "ar",
}: {
  children: React.ReactNode
  defaultLanguage?: Language
}) {
  const [language, setLanguage] = React.useState<Language>(defaultLanguage)

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguageContext() {
  const context = React.useContext(LanguageContext)
  return context
}

export function useTranslation<T extends Record<string, string>>(
  translations: Translations<T>,
  defaultLanguage: Language = "ar"
) {
  const context = useLanguageContext()
  const siteLocale = useLocale()
  const initialLanguage: Language =
    siteLocale === "zh" ? "zh" : defaultLanguage
  const [localLanguage, setLocalLanguage] =
    React.useState<Language>(initialLanguage)

  const language = context?.language ?? localLanguage
  const setLanguage = context?.setLanguage ?? setLocalLanguage

  React.useEffect(() => {
    setLanguage(siteLocale === "zh" ? "zh" : defaultLanguage)
  }, [defaultLanguage, setLanguage, siteLocale])

  const { dir, locale, values: t } = translations[language]
  return { language, setLanguage, dir, locale, t }
}

export interface LanguageSelectorProps {
  value: Language
  onValueChange: (value: Language) => void
}

export function LanguageSelector({
  value,
  onValueChange,
  className,
  languages = ["en", "zh", "ar", "he"],
}: LanguageSelectorProps & {
  className?: string
  languages?: Language[]
}) {
  const { locale, t } = useTranslations()
  const languageOptions = React.useMemo(
    () =>
      (["en", "zh", "ar", "he"] as const).map((code) => ({
        value: code,
        label: t(languageOptionKeys[code]),
      })),
    [locale, t]
  )

  return (
    <Select
      items={languageOptions}
      value={value}
      onValueChange={(nextValue) => onValueChange(nextValue as Language)}
    >
      <SelectTrigger
        size="sm"
        className={cn("w-36", className)}
        dir="ltr"
        data-name="language-selector"
      >
        <SelectValue />
      </SelectTrigger>
      <SelectContent
        dir="ltr"
        className="data-open:animate-none data-closed:animate-none"
      >
        <SelectGroup>
          {languageOptions
            .filter((option) => languages.includes(option.value as Language))
            .map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}
