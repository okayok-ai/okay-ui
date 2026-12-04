"use client"

import { useTranslations } from "@/lib/i18n/use-translations"

import * as React from "react"
import { toast } from "sonner"

import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/styles/radix-nova/ui/card"
import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoices,
  QuestionnaireDescription,
  QuestionnaireError,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnairePrevious,
  QuestionnaireProgress,
  QuestionnaireSubmit,
  QuestionnaireTitle,
} from "@/styles/radix-nova/ui/questionnaire"

const items = [
  {
    choices: [{ value: "fix" }, { value: "refactor" }, { value: "docs" }],
    name: "task",
    required: true,
  },
  {
    choices: [{ value: "summary" }, { value: "files" }, { value: "review" }],
    name: "output",
    required: true,
  },
] as const

const choiceKeyByField: Record<string, Record<string, string>> = {
  task: {
    "fix": "visitor.fixTheFailingTests",
    "refactor": "visitor.refactorTheDataLayer",
    "docs": "visitor.updateTheIntegrationGuide",
  },
  output: {
    "summary": "visitor.summaryOnly",
    "files": "visitor.summaryAndChangedFiles",
    "review": "visitor.fullReviewHandoff",
  },
}

function submittedChoice(
  translate: (key: string, fallback?: string) => string,
  value: FormDataEntryValue | readonly FormDataEntryValue[] | null,
  field: string
) {
  const labels = choiceKeyByField[field] ?? {}
  if (Array.isArray(value)) {
    const picked = value.flatMap((item) => {
      if (typeof item !== "string") return []
      const key = labels[item]
      return key ? [translate(key)] : [item]
    })
    return picked.length > 0 ? picked.join("、") : translate("examples.questionnaire.none")
  }
  if (typeof value !== "string" || value === "") {
    return translate("examples.questionnaire.none")
  }
  const choiceKey = labels[value]
  return choiceKey ? translate(choiceKey) : value
}

export function QuestionnaireCard() {
  const { t } = useTranslations()
  const taskTitleId = React.useId()
  const outputTitleId = React.useId()

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)

    toast(t("examples.toast.taskCreated"), {
      description: `${t("examples.questionnaire.taskLabel")}: ${submittedChoice(t, formData.get("task"), "task")} · ${t("examples.questionnaire.handoffLabel")}: ${submittedChoice(t, formData.get("output"), "output")}`,
    })
  }

  return (
    <Questionnaire
      className="mx-auto max-w-md"
      defaultItem="task"
      items={items}
      shortcuts="numbers"
      onSubmit={handleSubmit}
    >
      <Card>
        <QuestionnaireItem aria-labelledby={taskTitleId} name="task" required>
          <CardHeader>
            <QuestionnaireTitle id={taskTitleId} render={<CardTitle />}>
              {t("visitor.whatShouldTheAgentWorkOn")}
            </QuestionnaireTitle>
            <QuestionnaireDescription render={<CardDescription />}>
              {t("visitor.chooseTheTaskThatShouldBe")}
            </QuestionnaireDescription>
            <CardAction>
              <QuestionnaireProgress />
            </CardAction>
          </CardHeader>
          <CardContent>
            <QuestionnaireChoices>
              <QuestionnaireChoice value="fix">
                {t("visitor.fixTheFailingTests")}
              </QuestionnaireChoice>
              <QuestionnaireChoice value="refactor">
                {t("visitor.refactorTheDataLayer")}
              </QuestionnaireChoice>
              <QuestionnaireChoice value="docs">
                {t("visitor.updateTheIntegrationGuide")}
              </QuestionnaireChoice>
            </QuestionnaireChoices>
            <QuestionnaireError />
          </CardContent>
        </QuestionnaireItem>

        <QuestionnaireItem
          aria-labelledby={outputTitleId}
          name="output"
          required
        >
          <CardHeader>
            <QuestionnaireTitle id={outputTitleId} render={<CardTitle />}>
              {t("visitor.whatShouldTheFinalHandoffInclude")}
            </QuestionnaireTitle>
            <QuestionnaireDescription render={<CardDescription />}>
              {t("visitor.pickTheLevelOfDetailNeeded")}
            </QuestionnaireDescription>
            <CardAction>
              <QuestionnaireProgress />
            </CardAction>
          </CardHeader>
          <CardContent>
            <QuestionnaireChoices>
              <QuestionnaireChoice value="summary">
                {t("visitor.summaryOnly")}
              </QuestionnaireChoice>
              <QuestionnaireChoice value="files">
                {t("visitor.summaryAndChangedFiles")}
              </QuestionnaireChoice>
              <QuestionnaireChoice value="review">
                {t("visitor.fullReviewHandoff")}
              </QuestionnaireChoice>
            </QuestionnaireChoices>
            <QuestionnaireError />
          </CardContent>
        </QuestionnaireItem>

        <CardFooter>
          <QuestionnaireActions className="w-full">
            <QuestionnairePrevious />
            <QuestionnaireNext>{t("common.next")}</QuestionnaireNext>
            <QuestionnaireSubmit>{t("examples.questionnaire.createTask")}</QuestionnaireSubmit>
          </QuestionnaireActions>
        </CardFooter>
      </Card>
    </Questionnaire>
  )
}
