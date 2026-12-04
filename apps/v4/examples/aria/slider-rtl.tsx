"use client"

import * as React from "react"

import {
  useTranslation,
  type Translations,
} from "@/components/language-selector"
import { Slider } from "@/styles/aria-nova/ui-rtl/slider"

const translations: Translations = {
  en: {
    dir: "ltr",
    values: {
      label: "RTL slider",
    },
  },
  zh: {
    dir: "ltr",
    values: {
      label: "从右到左滑块",
    },
  },
  ar: {
    dir: "rtl",
    values: {
      label: "شريط تمرير من اليمين إلى اليسار",
    },
  },
  he: {
    dir: "rtl",
    values: {
      label: "מחוון מימין לשמאל",
    },
  },
}

export function SliderRtl() {
  const { dir, t } = useTranslation(translations, "ar")

  return (
    <Slider
      aria-label={t.label}
      defaultValue={[75]}
      maxValue={100}
      step={1}
      className="mx-auto w-full max-w-xs"
      dir={dir}
    />
  )
}
