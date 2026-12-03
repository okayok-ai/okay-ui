"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/styles/radix-nova/ui/resizable"

export function ResizableVertical() {
  const { t } = useTranslations()
  return (
    <ResizablePanelGroup
      orientation="vertical"
      className="min-h-[200px] max-w-sm rounded-lg border"
    >
      <ResizablePanel defaultSize="25%">
        <div className="flex h-full items-center justify-center p-6">
          <span className="font-semibold">{t("examples.resizable.header")}</span>
        </div>
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel defaultSize="75%">
        <div className="flex h-full items-center justify-center p-6">
          <span className="font-semibold">{t("examples.resizable.content")}</span>
        </div>
      </ResizablePanel>
    </ResizablePanelGroup>
  )
}
