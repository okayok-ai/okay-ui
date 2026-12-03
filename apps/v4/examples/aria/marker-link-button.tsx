"use client"

import { useTranslations } from "@/lib/i18n/use-translations"

import { GitBranchIcon, RotateCcwIcon } from "lucide-react"
import { toast } from "sonner"

import { Marker, MarkerContent, MarkerIcon } from "@/styles/aria-rhea/ui/marker"

export function MarkerLinkButtonDemo() {
  const { t } = useTranslations()
  return (
    <div className="flex w-full max-w-sm flex-col gap-8 py-12">
      <Marker render={(props) => <a href="#links-and-buttons" {...props} />}>
        <MarkerIcon>
          <GitBranchIcon />
        </MarkerIcon>
        <MarkerContent>{t("examples.marker.viewThePullRequest")}</MarkerContent>
      </Marker>
      <Marker
        className="transition-colors hover:text-foreground"
        render={(props) => (
          <button
            {...props}
            type="button"
            onClick={() => toast(t("visitor.youClickedTheRevertButton"))}
          />
        )}
      >
        <MarkerIcon>
          <RotateCcwIcon />
        </MarkerIcon>
        <MarkerContent>{t("examples.marker.revertThisChange")}</MarkerContent>
      </Marker>
    </div>
  )
}
