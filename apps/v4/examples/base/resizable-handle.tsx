"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/styles/base-nova/ui/resizable"

export default function ResizableHandleDemo() {
  const { t } = useTranslations()
  return (
    <ResizablePanelGroup
      orientation="horizontal"
      className="min-h-[200px] max-w-sm rounded-lg border"
    >
      <ResizablePanel defaultSize="25%">
        <div className="flex h-full items-center justify-center p-6">
          <span className="font-semibold">{t("blocks.sidebar")}</span>
        </div>
      </ResizablePanel>
      <ResizableHandle withHandle />
      <ResizablePanel defaultSize="75%">
        <div className="flex h-full items-center justify-center p-6">
          <span className="font-semibold">{t("examples.resizable.content")}</span>
        </div>
      </ResizablePanel>
    </ResizablePanelGroup>
  )
}
