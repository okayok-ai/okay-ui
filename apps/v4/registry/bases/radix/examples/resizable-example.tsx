"use client"

import { useTranslations } from "@/lib/i18n/use-translations"

import * as React from "react"
import type { Layout } from "react-resizable-panels"

import {
  Example,
  ExampleWrapper,
} from "@/registry/bases/radix/components/example"
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/registry/bases/radix/ui/resizable"

export default function ResizableExample() {
  return (
    <ExampleWrapper>
      <ResizableHorizontal />
      <ResizableVertical />
      <ResizableWithHandle />
      <ResizableNested />
      <ResizableControlled />
    </ExampleWrapper>
  )
}

function ResizableHorizontal() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.section.s021")}>
      <ResizablePanelGroup
        orientation="horizontal"
        className="min-h-[200px] rounded-lg border style-lyra:rounded-none style-sera:rounded-none"
      >
        <ResizablePanel defaultSize="25%">
          <div className="flex h-full items-center justify-center p-6">
            <span className="font-semibold">{t("blocks.sidebar")}</span>
          </div>
        </ResizablePanel>
        <ResizableHandle />
        <ResizablePanel defaultSize="75%">
          <div className="flex h-full items-center justify-center p-6">
            <span className="font-semibold">{t("examples.resizable.content")}</span>
          </div>
        </ResizablePanel>
      </ResizablePanelGroup>
    </Example>
  )
}

function ResizableVertical() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.section.s005")}>
      <ResizablePanelGroup
        orientation="vertical"
        className="min-h-[200px] rounded-lg border style-lyra:rounded-none style-sera:rounded-none"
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
    </Example>
  )
}

function ResizableWithHandle() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.heading.h061")}>
      <ResizablePanelGroup
        orientation="horizontal"
        className="min-h-[200px] rounded-lg border style-lyra:rounded-none style-sera:rounded-none"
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
    </Example>
  )
}

function ResizableNested() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.section.s024")}>
      <ResizablePanelGroup
        orientation="horizontal"
        className="rounded-lg border style-lyra:rounded-none style-sera:rounded-none"
      >
        <ResizablePanel defaultSize="50%">
          <div className="flex h-[200px] items-center justify-center p-6">
            <span className="font-semibold">{t("examples.resizable.one")}</span>
          </div>
        </ResizablePanel>
        <ResizableHandle />
        <ResizablePanel defaultSize="50%">
          <ResizablePanelGroup orientation="vertical">
            <ResizablePanel defaultSize="25%">
              <div className="flex h-full items-center justify-center p-6">
                <span className="font-semibold">{t("examples.resizable.two")}</span>
              </div>
            </ResizablePanel>
            <ResizableHandle />
            <ResizablePanel defaultSize="75%">
              <div className="flex h-full items-center justify-center p-6">
                <span className="font-semibold">{t("examples.resizable.three")}</span>
              </div>
            </ResizablePanel>
          </ResizablePanelGroup>
        </ResizablePanel>
      </ResizablePanelGroup>
    </Example>
  )
}

function ResizableControlled() {
  const { t } = useTranslations()

  const [layout, setLayout] = React.useState<Layout>({})

  return (
    <Example title={t("examples.section.s014")}>
      <ResizablePanelGroup
        orientation="horizontal"
        className="min-h-[200px] rounded-lg border style-lyra:rounded-none style-sera:rounded-none"
        onLayoutChange={setLayout}
      >
        <ResizablePanel defaultSize="30%" id="left" minSize="20%">
          <div className="flex h-full flex-col items-center justify-center gap-2 p-6">
            <span className="font-semibold">
              {Math.round(layout.left ?? 30)}%
            </span>
          </div>
        </ResizablePanel>
        <ResizableHandle />
        <ResizablePanel defaultSize="70%" id="right" minSize="30%">
          <div className="flex h-full flex-col items-center justify-center gap-2 p-6">
            <span className="font-semibold">
              {Math.round(layout.right ?? 70)}%
            </span>
          </div>
        </ResizablePanel>
      </ResizablePanelGroup>
    </Example>
  )
}
