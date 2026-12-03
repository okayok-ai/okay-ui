"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Slider } from "@/styles/aria-nova/ui/slider"

export function SliderDisabled() {
  const { t } = useTranslations()
  return (
    <Slider
      aria-label={t("examples.slider.disabledSlider")}
      defaultValue={[50]}
      maxValue={100}
      step={1}
      isDisabled
      className="mx-auto w-full max-w-xs"
    />
  )
}
