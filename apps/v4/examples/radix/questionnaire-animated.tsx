"use client"

import { useTranslations } from "@/lib/i18n/use-translations"

import * as React from "react"
import { toast } from "sonner"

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
  { name: "task", required: true },
  { name: "review", required: true },
  { name: "delivery", required: true },
] as const

const itemClassName =
  "data-active:animate-in data-active:fade-in-0 data-active:slide-in-from-bottom-2 data-active:duration-300 motion-reduce:animate-none"

const choiceKeyByField: Record<string, Record<string, string>> = {
  task: {
    "implement": "visitor.implementTheRequestedChange",
    "debug": "visitor.debugTheCurrentBehavior",
    "review": "visitor.reviewTheImplementation",
  },
  review: {
    "targeted": "visitor.targetedChecks",
    "complete": "visitor.completeTestSuite",
    "manual": "visitor.testsAndManualQa",
  },
  delivery: {
    "summary": "visitor.conciseSummary",
    "diff": "visitor.summaryAndChangedFiles",
    "handoff": "visitor.detailedReviewHandoff",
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

export function QuestionnaireAnimated() {
  const { t } = useTranslations()
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)

    toast(t("examples.toast.workflowSaved"), {
      description: `${t("examples.questionnaire.taskLabel")}: ${submittedChoice(t, formData.get("task"), "task")} · ${t("examples.questionnaire.reviewLabel")}: ${submittedChoice(t, formData.get("review"), "review")} · ${t("examples.questionnaire.deliveryLabel")}: ${submittedChoice(t, formData.get("delivery"), "delivery")}`,
    })
  }

  return (
    <Questionnaire
      className="mx-auto max-w-md"
      defaultItem="task"
      items={items}
      onSubmit={handleSubmit}
    >
      <QuestionnaireProgress />

      <QuestionnaireItem className={itemClassName} name="task" required>
        <QuestionnaireTitle>{t("examples.questionnaire.agentDo")}</QuestionnaireTitle>
        <QuestionnaireDescription>
          {t("visitor.chooseTheTaskForThisRun")}
        </QuestionnaireDescription>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="implement">
            {t("visitor.implementTheRequestedChange")}
          </QuestionnaireChoice>
          <QuestionnaireChoice value="debug">
            {t("visitor.debugTheCurrentBehavior")}
          </QuestionnaireChoice>
          <QuestionnaireChoice value="review">
            {t("visitor.reviewTheImplementation")}
          </QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError />
      </QuestionnaireItem>

      <QuestionnaireItem className={itemClassName} name="review" required>
        <QuestionnaireTitle>
          {t("visitor.howShouldTheWorkBeReviewed")}
        </QuestionnaireTitle>
        <QuestionnaireDescription>
          {t("visitor.selectTheVerificationDepth")}
        </QuestionnaireDescription>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="targeted">
            {t("visitor.targetedChecks")}
          </QuestionnaireChoice>
          <QuestionnaireChoice value="complete">
            {t("visitor.completeTestSuite")}
          </QuestionnaireChoice>
          <QuestionnaireChoice value="manual">
            {t("visitor.testsAndManualQa")}
          </QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError />
      </QuestionnaireItem>

      <QuestionnaireItem className={itemClassName} name="delivery" required>
        <QuestionnaireTitle>
          {t("visitor.howShouldTheResultBeDelivered")}
        </QuestionnaireTitle>
        <QuestionnaireDescription>
          {t("visitor.chooseTheFinalHandoffFormat")}
        </QuestionnaireDescription>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="summary">
            {t("visitor.conciseSummary")}
          </QuestionnaireChoice>
          <QuestionnaireChoice value="diff">
            {t("visitor.summaryAndChangedFiles")}
          </QuestionnaireChoice>
          <QuestionnaireChoice value="handoff">
            {t("visitor.detailedReviewHandoff")}
          </QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError />
      </QuestionnaireItem>

      <QuestionnaireActions>
        <QuestionnairePrevious />
        <QuestionnaireNext>{t("common.next")}</QuestionnaireNext>
        <QuestionnaireSubmit>{t("examples.questionnaire.saveWorkflow")}</QuestionnaireSubmit>
      </QuestionnaireActions>
    </Questionnaire>
  )
}
