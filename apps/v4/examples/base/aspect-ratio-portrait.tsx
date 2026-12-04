"use client"

import { useTranslations } from "@/lib/i18n/use-translations"

import Image from "next/image"

import { AspectRatio } from "@/styles/base-nova/ui/aspect-ratio"

export function AspectRatioPortrait() {
  const { t } = useTranslations()
  return (
    <AspectRatio
      ratio={9 / 16}
      className="w-full max-w-[10rem] rounded-lg bg-muted"
    >
      <Image
        src="https://avatar.vercel.sh/shadcn1"
        alt={t("examples.alt.photo")}
        fill
        className="rounded-lg object-cover grayscale dark:brightness-20"
      />
    </AspectRatio>
  )
}
