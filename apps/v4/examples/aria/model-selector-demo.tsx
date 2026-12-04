"use client"

import * as React from "react"
import { ArrowUpIcon, ChevronDownIcon, PlusIcon } from "lucide-react"

import { fillMessage } from "@/lib/i18n/messages"
import { useTranslations } from "@/lib/i18n/use-translations"
import {
  DropdownMenu,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/styles/aria-rhea/ui/dropdown-menu"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupTextarea,
} from "@/styles/aria-rhea/ui/input-group"

const providers = [
  {
    name: "OpenAI",
    models: [
      { id: "gpt-5", name: "GPT-5" },
      { id: "gpt-5-mini", name: "GPT-5 mini" },
    ],
  },
  {
    name: "Anthropic",
    models: [
      { id: "claude-sonnet-4-5", name: "Claude Sonnet 4.5" },
      { id: "claude-haiku-4-5", name: "Claude Haiku 4.5" },
    ],
  },
]

const models = providers.flatMap((provider) => provider.models)

const efforts = [
  { id: "low", nameKey: "examples.radio.low" },
  { id: "medium", nameKey: "examples.shared.medium" },
  { id: "high", nameKey: "examples.radio.high" },
]

export function ModelSelectorDemo() {
  const { t } = useTranslations()
  const [text, setText] = React.useState("")
  const [model, setModel] = React.useState(models[0].id)
  const [effort, setEffort] = React.useState(efforts[1].id)
  const formRef = React.useRef<HTMLFormElement>(null)
  const currentModel = models.find((item) => item.id === model) ?? models[0]
  const currentEffort = efforts.find((item) => item.id === effort) ?? efforts[1]
  const canSend = text.trim().length > 0

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!canSend) {
      return
    }

    setText("")
  }

  return (
    <div className="mx-auto w-full max-w-lg py-6">
      <form ref={formRef} onSubmit={onSubmit}>
        <InputGroup>
          <InputGroupTextarea
            value={text}
            onChange={(event) => {
              setText(
                typeof event === "string" ? event : event.currentTarget.value
              )
            }}
            placeholder={t("examples.shared.askAgentChangeCode")}
            onKeyDown={(event) => {
              if (event.key === "Enter" && !event.shiftKey) {
                event.preventDefault()
                formRef.current?.requestSubmit()
              }
            }}
            className="p-3"
          />
          <InputGroupAddon align="block-end">
            <InputGroupButton
              type="submit"
              size="icon-sm"
              variant="outline"
              className="rounded-full"
              isDisabled={canSend}
              aria-label={t("examples.modelSelectorDemo.attach")}
            >
              <PlusIcon />
            </InputGroupButton>
            <DropdownMenuTrigger>
              <InputGroupButton
                size="sm"
                variant="outline"
                aria-label={fillMessage(t("examples.model.modelLabel"), {
                  name: currentModel.name,
                })}
                className="ml-auto"
              >
                {currentModel.name}
                <ChevronDownIcon />
              </InputGroupButton>
              <DropdownMenu
                className="w-48"
                selectionMode="single"
                disallowEmptySelection
                selectedKeys={[model]}
                onSelectionChange={(keys) => setModel([...keys][0] as string)}
              >
                {providers.map((provider, index) => (
                  <React.Fragment key={provider.name}>
                    {index > 0 && <DropdownMenuSeparator />}
                    <DropdownMenuGroup>
                      <DropdownMenuLabel>{provider.name}</DropdownMenuLabel>
                      {provider.models.map((item) => (
                        <DropdownMenuItem key={item.id} id={item.id}>
                          {item.name}
                        </DropdownMenuItem>
                      ))}
                    </DropdownMenuGroup>
                  </React.Fragment>
                ))}
              </DropdownMenu>
            </DropdownMenuTrigger>
            <DropdownMenuTrigger>
              <InputGroupButton
                size="sm"
                variant="outline"
                aria-label={fillMessage(t("examples.model.effortLabel"), {
                  name: t(currentEffort.nameKey),
                })}
              >
                <span className="text-muted-foreground">
                  {t("examples.effort")}
                </span>
                {t(currentEffort.nameKey)}
                <ChevronDownIcon />
              </InputGroupButton>
              <DropdownMenu
                className="w-36"
                selectionMode="single"
                disallowEmptySelection
                selectedKeys={[effort]}
                onSelectionChange={(keys) => setEffort([...keys][0] as string)}
              >
                <DropdownMenuGroup>
                  <DropdownMenuLabel>{t("examples.effort")}</DropdownMenuLabel>
                  {efforts.map((item) => (
                    <DropdownMenuItem key={item.id} id={item.id}>
                      {t(item.nameKey)}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuGroup>
              </DropdownMenu>
            </DropdownMenuTrigger>
            <InputGroupButton
              type="submit"
              size="icon-sm"
              variant="default"
              className="rounded-full"
              isDisabled={!canSend}
              aria-label={t("examples.send")}
            >
              <ArrowUpIcon />
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
      </form>
    </div>
  )
}
