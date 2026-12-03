"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
export function ShimmerRtl() {
  const { t } = useTranslations()

  return (
    <div className="mx-auto grid w-full max-w-lg gap-6 text-center text-sm text-muted-foreground sm:grid-cols-2">
      <div className="flex flex-col gap-3">
        <p dir="ltr" className="shimmer">
          {t("examples.generating")}
        </p>
        <p className="font-mono text-xs">dir=&quot;ltr&quot;</p>
      </div>
      <div className="flex flex-col gap-3">
        <p dir="rtl" className="shimmer">
          جارٍ إنشاء الرد&hellip;
        </p>
        <p className="font-mono text-xs">dir=&quot;rtl&quot;</p>
      </div>
    </div>
  )
}
