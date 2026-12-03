"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
export function ShimmerSpread() {
  const { t } = useTranslations()

  return (
    <div className="mx-auto grid w-full max-w-lg gap-6 text-center text-sm text-muted-foreground sm:grid-cols-2">
      <div className="flex flex-col gap-3">
        <p className="shimmer shimmer-spread-4">{t("examples.generating")}</p>
        <p className="font-mono text-xs">shimmer-spread-4</p>
      </div>
      <div className="flex flex-col gap-3">
        <p className="shimmer shimmer-spread-24">{t("examples.generating")}</p>
        <p className="font-mono text-xs">shimmer-spread-24</p>
      </div>
    </div>
  )
}
