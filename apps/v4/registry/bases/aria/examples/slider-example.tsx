"use client"

import { useTranslations } from "@/lib/i18n/use-translations"

import * as React from "react"

import {
  Example,
  ExampleWrapper,
} from "@/registry/bases/aria/components/example"
import { Label } from "@/registry/bases/aria/ui/label"
import { Slider } from "@/registry/bases/aria/ui/slider"

export default function SliderExample() {
  return (
    <ExampleWrapper>
      <SliderBasic />
      <SliderRange />
      <SliderMultiple />
      <SliderVertical />
      <SliderControlled />
      <SliderDisabled />
    </ExampleWrapper>
  )
}

function SliderBasic() {
  const { t } = useTranslations()
  return (
    <Example title={t("visitor.basic")}>
      <Slider
        aria-label={t("examples.aria.a050")}
        defaultValue={50}
        maxValue={100}
        step={1}
      />
    </Example>
  )
}

function SliderRange() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.slider.range")}>
      <Slider
        aria-label={t("examples.aria.a058")}
        defaultValue={[25, 50]}
        maxValue={100}
        step={5}
      />
    </Example>
  )
}

function SliderMultiple() {
  const { t } = useTranslations()

  return (
    <Example title={t("examples.heading.h088")}>
      <Slider
        aria-label={t("examples.aria.a056")}
        defaultValue={[10, 20, 70]}
        maxValue={100}
        step={10}
      />
    </Example>
  )
}

function SliderVertical() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.section.s005")}>
      <div className="flex items-center gap-6">
        <Slider
          aria-label={t("examples.slider.verticalSlider")}
          defaultValue={[50]}
          maxValue={100}
          step={1}
          orientation="vertical"
          className="h-40"
        />
        <Slider
          aria-label={t("examples.slider.verticalSlider")}
          defaultValue={[25]}
          maxValue={100}
          step={1}
          orientation="vertical"
          className="h-40"
        />
      </div>
    </Example>
  )
}

function SliderControlled() {
  const { t } = useTranslations()
  const [value, setValue] = React.useState([0.3, 0.7])

  return (
    <Example title={t("examples.section.s014")}>
      <div className="grid w-full gap-3">
        <div className="flex items-center justify-between gap-2">
          <Label htmlFor="slider-demo-temperature">{t("examples.slider.temperature")}</Label>
          <span className="text-sm text-muted-foreground">
            {value.join(", ")}
          </span>
        </div>
        <Slider
          aria-label={t("examples.aria.a051")}
          id="slider-demo-temperature"
          value={value}
          onChange={setValue}
          minValue={0}
          maxValue={1}
          step={0.1}
        />
      </div>
    </Example>
  )
}

function SliderDisabled() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.disabled")}>
      <Slider
        aria-label={t("examples.slider.disabledSlider")}
        defaultValue={[50]}
        maxValue={100}
        step={1}
        isDisabled
      />
    </Example>
  )
}
