"use client"

import { useCallback } from "react"

import { lookupCopy } from "@/lib/i18n/copy-keys"
import { useTranslations } from "@/lib/i18n/use-translations"

/** 把示例里的固定英文界面文案换成当前语言。不在目录里的字符串原样返回。 */
export function useCopy() {
  const { t } = useTranslations()

  return useCallback(
    (text: string) => lookupCopy(text, t),
    [t]
  )
}
