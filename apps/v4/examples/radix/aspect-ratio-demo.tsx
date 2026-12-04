"use client"

import { useTranslations } from "@/lib/i18n/use-translations"

import Image from "next/image"

import { AspectRatio } from "@/styles/radix-nova/ui/aspect-ratio"

export default function AspectRatioDemo() {
  const { t } = useTranslations()
  return (
    <div className="w-full max-w-sm">
      <AspectRatio ratio={16 / 9} className="rounded-lg bg-muted">
        <Image
          src="https://avatar.vercel.sh/shadcn1"
          alt={t("examples.alt.photo")}
          fill
          className="w-full rounded-lg object-cover grayscale dark:brightness-20"
        />
      </AspectRatio>
    </div>
  )
}
