"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { BotIcon, ChevronDownIcon } from "lucide-react"

import { Button } from "@/styles/base-nova/ui/button"
import { ButtonGroup } from "@/styles/base-nova/ui/button-group"
import {
  Field,
  FieldDescription,
  FieldLabel,
} from "@/styles/base-nova/ui/field"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/styles/base-nova/ui/popover"
import { Textarea } from "@/styles/base-nova/ui/textarea"

export default function ButtonGroupPopover() {
  const { t } = useTranslations()
  return (
    <ButtonGroup>
      <Button variant="outline">
        <BotIcon /> Copilot
      </Button>
      <Popover>
        <PopoverTrigger
          render={
            <Button variant="outline" size="icon" aria-label={t("examples.shared.openPopover")} />
          }
        >
          <ChevronDownIcon />
        </PopoverTrigger>
        <PopoverContent align="end" className="rounded-xl text-sm">
          <PopoverHeader>
            <PopoverTitle>{t("examples.buttonGroup.startNewTaskCopilot")}</PopoverTitle>
            <PopoverDescription>
              {t("visitor.describeYourTaskInNaturalLanguage")}
            </PopoverDescription>
          </PopoverHeader>
          <Field>
            <FieldLabel htmlFor="task" className="sr-only">
              {t("visitor.taskDescription")}
            </FieldLabel>
            <Textarea
              id="task"
              placeholder={t("examples.buttonGroup.needTo")}
              className="resize-none"
            />
            <FieldDescription>
              {t("visitor.copilotWillOpenAPullRequest")}
            </FieldDescription>
          </Field>
        </PopoverContent>
      </Popover>
    </ButtonGroup>
  )
}
