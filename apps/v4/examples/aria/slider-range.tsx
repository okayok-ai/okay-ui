"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Slider } from "@/styles/aria-nova/ui/slider"

export function SliderRange() {
  const { t } = useTranslations()
  return (
    <Slider
      aria-label={t("examples.slider.range")}
      defaultValue={[25, 50]}
      maxValue={100}
      step={5}
      className="mx-auto w-full max-w-xs"
    />
  )
}
