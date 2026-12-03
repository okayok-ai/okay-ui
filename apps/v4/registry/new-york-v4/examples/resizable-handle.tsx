"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/registry/new-york-v4/ui/resizable"

export default function ResizableHandleDemo() {
  const { t } = useTranslations()

  return (
    <ResizablePanelGroup
      orientation="horizontal"
      className="min-h-[200px] max-w-md rounded-lg border md:min-w-[450px]"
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
