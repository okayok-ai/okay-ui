"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Slider } from "@/styles/aria-nova/ui/slider"

export function SliderMultiple() {
  const { t } = useTranslations()
  return (
    <Slider
      aria-label={t("examples.p5e15b29d")}
      defaultValue={[10, 20, 70]}
      maxValue={100}
      step={10}
      className="mx-auto w-full max-w-xs"
    />
  )
}
