"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { buttonVariants } from "@/styles/aria-nova/ui/button"

export default function ButtonRender() {
  const { t } = useTranslations()

  return (
    <a
      href="#"
      className={buttonVariants({ variant: "secondary", size: "sm" })}
    >
      {t("blocks.login")}
    </a>
  )
}
