import { cn } from "cn"

import { getTranslator } from "@/lib/i18n/get-translator"
import { Button } from "@/styles/base-nova/ui/button"

export async function OpenInV0Cta({ className }: React.ComponentProps<"div">) {
  const { t } = await getTranslator()

  return (
    <div
      className={cn(
        "group relative flex flex-col gap-2 rounded-2xl bg-surface p-6 text-sm text-surface-foreground",
        className
      )}
    >
      <div className="text-base leading-tight font-semibold text-balance group-hover:underline">
        {t("docs.deployTitle")}
      </div>
      <div className="text-muted-foreground">{t("docs.deployTrusted")}</div>
      <div className="text-muted-foreground">{t("docs.deployBody")}</div>
      <Button variant="outline" size="sm" className="mt-2 w-fit">
        {t("common.deployNow")}
      </Button>
      <a
        href="https://vercel.com/new?utm_source=shadcn_site&utm_medium=web&utm_campaign=docs_cta_deploy_now_callout"
        target="_blank"
        rel="noreferrer"
        className="absolute inset-0"
      >
        <span className="sr-only">{t("common.deployToVercel")}</span>
      </a>
    </div>
  )
}
