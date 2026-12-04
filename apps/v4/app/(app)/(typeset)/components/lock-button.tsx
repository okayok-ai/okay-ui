"use client"

import {
  SquareLock01Icon,
  SquareUnlock01Icon,
} from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import { cn } from "cn"

import {
  useLocks,
  type LockableParam,
} from "@/app/(app)/(typeset)/hooks/use-locks"
import { useTranslations } from "@/lib/i18n/use-translations"

export function LockButton({
  param,
  className,
}: {
  param: LockableParam
  className?: string
}) {
  const { isLocked, toggleLock } = useLocks()
  const { t } = useTranslations()
  const locked = isLocked(param)
  const lockLabel = locked ? t("create.unlock") : t("create.lock")

  return (
    <button
      type="button"
      title={lockLabel}
      aria-label={lockLabel}
      onClick={() => toggleLock(param)}
      data-locked={locked}
      className={cn(
        "flex size-4 cursor-pointer items-center justify-center rounded opacity-0 ring-foreground/60 transition-opacity outline-none group-focus-within/picker:opacity-100 group-hover/picker:opacity-100 focus:opacity-100 focus-visible:ring-1 data-[locked=true]:opacity-100 max-md:hidden pointer-coarse:hidden",
        className
      )}
    >
      <HugeiconsIcon
        icon={locked ? SquareLock01Icon : SquareUnlock01Icon}
        strokeWidth={2}
        className="size-5 text-foreground"
      />
    </button>
  )
}
