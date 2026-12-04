"use client"

import { cn } from "cn"

import { useTranslations } from "@/lib/i18n/use-translations"
import { THEMES } from "@/lib/themes"
import { useThemeConfig } from "@/components/active-theme"
import { Label } from "@/styles/base-nova/ui/label"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/styles/base-nova/ui/select"

import { CopyCodeButton } from "./theme-customizer"

const THEME_LABEL_KEYS: Record<string, string> = {
  blue: "theme.blue",
  green: "theme.green",
  neutral: "sera.theme.neutral",
  orange: "theme.orange",
  red: "theme.red",
  rose: "theme.rose",
  violet: "theme.violet",
  yellow: "theme.yellow",
}

export function ThemeSelector({ className }: React.ComponentProps<"div">) {
  const { activeTheme, setActiveTheme } = useThemeConfig()
  const { t } = useTranslations()

  const value = activeTheme === "default" ? "neutral" : activeTheme

  const items = THEMES.map((theme) => ({
    label: THEME_LABEL_KEYS[theme.name]
      ? t(THEME_LABEL_KEYS[theme.name])
      : theme.label,
    value: theme.name,
  }))

  return (
    <div className={cn("flex items-center gap-2", className)}>
      <Label htmlFor="theme-selector" className="sr-only">
        {t("create.theme")}
      </Label>
      <Select
        items={items}
        value={value}
        onValueChange={(value) => value && setActiveTheme(value)}
      >
        <SelectTrigger id="theme-selector" className="w-36">
          <SelectValue placeholder={t("theme.select")} />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>{t("create.theme")}</SelectLabel>
            {items.map((item) => (
              <SelectItem
                key={item.value}
                value={item.value}
                className="data-[state=checked]:opacity-50"
              >
                {item.label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
      <CopyCodeButton
        variant="secondary"
        size="icon-sm"
        className="rounded-lg border bg-transparent"
      />
    </div>
  )
}
