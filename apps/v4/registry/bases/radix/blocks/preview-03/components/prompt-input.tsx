"use client"

import { useTranslations } from "@/lib/i18n/use-translations"


import { useCopy } from "@/lib/i18n/use-copy"
import * as React from "react"
import { type ChatStatus } from "ai"
import { cn } from "cn"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/registry/bases/radix/ui/dropdown-menu"
import { FieldGroup } from "@/registry/bases/radix/ui/field"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupTextarea,
} from "@/registry/bases/radix/ui/input-group"
import { IconPlaceholder } from "@/app/(create)/components/icon-placeholder"

export function PromptInput({
  onSubmit,
  status,
  className,
  defaultValue,
}: {
  onSubmit: (input: string) => void
  status: ChatStatus
  className?: string
  defaultValue?: string
}) {
  const { t } = useTranslations()

  const copyText = useCopy()

  const [value, setValue] = React.useState(defaultValue ?? "")

  React.useEffect(() => {
    setValue(defaultValue ?? "")
  }, [defaultValue])
  function handleFormSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (value?.trim()) {
      onSubmit(value)
    }
  }

  const isBusy = status === "submitted" || status === "streaming"
  const showStopButton = status === "streaming"
  const showSendButton = status !== "streaming"

  return (
    <form
      onSubmit={handleFormSubmit}
      className={cn("w-full", className)}
      id="chat-form"
    >
      <FieldGroup className="gap-1">
        <InputGroup>
          <InputGroupTextarea
            placeholder={copyText("Ask me anything...")}
            className="h-10 min-h-10 overflow-y-auto transition-all"
            value={value}
            onChange={(event) => setValue(event.target.value)}
          />
          <InputGroupAddon align="block-end" className="p-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <InputGroupButton variant="ghost" size="icon-sm">
                  <IconPlaceholder
                    lucide="PlusIcon"
                    tabler="IconPlus"
                    hugeicons="PlusSignIcon"
                    phosphor="PlusIcon"
                    remixicon="RiAddLine"
                  />
                  <span className="sr-only">{copyText("Add")}</span>
                </InputGroupButton>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-fit">
                <DropdownMenuGroup>
                  <DropdownMenuItem>
                    <IconPlaceholder
                      lucide="PaperclipIcon"
                      tabler="IconPaperclip"
                      hugeicons="AttachmentIcon"
                      phosphor="PaperclipIcon"
                      remixicon="RiAttachmentLine"
                    />
                    {copyText("Add Photos and Files")} </DropdownMenuItem>
                  <DropdownMenuItem>
                    <IconPlaceholder
                      lucide="MonitorIcon"
                      tabler="IconDeviceDesktop"
                      hugeicons="ComputerIcon"
                      phosphor="MonitorIcon"
                      remixicon="RiComputerLine"
                    />
                    {copyText("Take a Screenshot")} </DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  <DropdownMenuItem>
                    <IconPlaceholder
                      lucide="ImageIcon"
                      tabler="IconPhoto"
                      hugeicons="ImageIcon"
                      phosphor="ImageIcon"
                      remixicon="RiImageLine"
                    />
                    {copyText("Create Image")} </DropdownMenuItem>
                  <DropdownMenuItem>
                    <IconPlaceholder
                      lucide="BrainIcon"
                      tabler="IconBrain"
                      hugeicons="AiBrainIcon"
                      phosphor="BrainIcon"
                      remixicon="RiBrainLine"
                    />
                    {copyText("Deep Research")} </DropdownMenuItem>
                  <DropdownMenuItem>
                    <IconPlaceholder
                      lucide="GlobeIcon"
                      tabler="IconGlobe"
                      hugeicons="Globe02Icon"
                      phosphor="GlobeIcon"
                      remixicon="RiGlobeLine"
                    />
                    {copyText("Web Search")} </DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  <DropdownMenuSub>
                    <DropdownMenuSubTrigger>
                      <IconPlaceholder
                        lucide="MoreHorizontalIcon"
                        tabler="IconDots"
                        hugeicons="MoreHorizontalCircle01Icon"
                        phosphor="DotsThreeOutlineIcon"
                        remixicon="RiMoreLine"
                      />
                      {copyText("More")} </DropdownMenuSubTrigger>
                    <DropdownMenuSubContent>
                      <DropdownMenuItem>
                        <IconPlaceholder
                          lucide="BotIcon"
                          tabler="IconRobot"
                          hugeicons="RoboticIcon"
                          phosphor="RobotIcon"
                          remixicon="RiRobotLine"
                        />
                        {copyText("Agent Mode")} </DropdownMenuItem>
                      <DropdownMenuItem>
                        <IconPlaceholder
                          lucide="BookOpenIcon"
                          tabler="IconBook"
                          hugeicons="BookOpen02Icon"
                          phosphor="BookOpenIcon"
                          remixicon="RiBookOpenLine"
                        />
                        {copyText("Add Sources")} </DropdownMenuItem>
                      <DropdownMenuItem>
                        <IconPlaceholder
                          lucide="CheckIcon"
                          tabler="IconCheck"
                          hugeicons="Tick02Icon"
                          phosphor="CheckIcon"
                          remixicon="RiCheckLine"
                        />
                        {copyText("Create Tasks")} </DropdownMenuItem>
                    </DropdownMenuSubContent>
                  </DropdownMenuSub>
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>
            <InputGroupButton
              variant="default"
              size="icon-sm"
              type="submit"
              disabled={isBusy || !value?.trim()}
              className="ml-auto data-[visible=false]:hidden"
              data-visible={showSendButton}
            >
              <IconPlaceholder
                lucide="ArrowUpIcon"
                tabler="IconArrowUp"
                hugeicons="ArrowUp02Icon"
                phosphor="ArrowUpIcon"
                remixicon="RiArrowUpLine"
              />
              <span className="sr-only">{copyText("Send")}</span>
            </InputGroupButton>
            <InputGroupButton
              size="icon-sm"
              variant="default"
              type="button"
              data-visible={showStopButton}
              className="ml-auto data-[visible=false]:hidden"
            >
              <IconPlaceholder
                lucide="SquareIcon"
                tabler="IconPlayerStop"
                hugeicons="StopCircleIcon"
                phosphor="StopCircleIcon"
                remixicon="RiStopCircleLine"
                className="fill-foreground"
              />
              <span className="sr-only">{copyText("Stop")}</span>
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
      </FieldGroup>
    </form>
  )
}
