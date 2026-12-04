"use client"

import { useTranslations } from "@/lib/i18n/use-translations"

import * as React from "react"
import type { QuestionnaireItemStatus } from "@shadcn/react/questionnaire"
import { toast } from "sonner"

import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoices,
  QuestionnaireDescription,
  QuestionnaireError,
  QuestionnaireInput,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnairePrevious,
  QuestionnaireProgress,
  QuestionnaireSkip,
  QuestionnaireSubmit,
  QuestionnaireTitle,
} from "@/styles/radix-nova/ui/questionnaire"

const items = [
  { name: "task", required: true },
  { name: "constraints" },
  { name: "review", required: true },
] as const

const choiceKeyByField: Record<string, Record<string, string>> = {
  task: {
    "feature": "examples.questionnaire.newFeature",
    "fix": "examples.questionnaire.bugFix",
    "refactor": "examples.questionnaire.refactor",
  },
  constraints: {
    "no-dependencies": "visitor.doNotAddDependencies",
    "no-migrations": "visitor.doNotChangeTheDatabase",
    "preserve-api": "visitor.preserveThePublicApi",
  },
  review: {
    "tests": "visitor.runTheTestSuite",
    "diff": "visitor.reviewTheFinalDiff",
    "both": "visitor.testsAndDiffReview",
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

export function QuestionnaireSkipExample() {
  const { t } = useTranslations()
  const [constraintStatus, setConstraintStatus] =
    React.useState<QuestionnaireItemStatus>("unanswered")

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const answers = {
      task: formData.get("task"),
      constraints: formData.get("constraints"),
      constraintStatus,
      review: formData.get("review"),
    }

    toast(t("examples.toast.briefSubmitted"), {
      description: `${t("examples.questionnaire.taskLabel")}: ${submittedChoice(t, answers.task, "task")} · ${t("examples.questionnaire.constraintsLabel")}: ${
        answers.constraintStatus === "skipped"
          ? t("examples.questionnaire.skipped")
          : (submittedChoice(t, answers.constraints, "constraints"))
      } · ${t("examples.questionnaire.reviewLabel")}: ${submittedChoice(t, answers.review, "review")}`,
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

      <QuestionnaireItem name="task" required>
        <QuestionnaireTitle>{t("examples.questionnaire.kindChange")}</QuestionnaireTitle>
        <QuestionnaireDescription>
          {t("visitor.chooseTheCategoryThatBestDescribes")}
        </QuestionnaireDescription>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="feature">{t("examples.questionnaire.newFeature")}</QuestionnaireChoice>
          <QuestionnaireChoice value="fix">{t("examples.questionnaire.bugFix")}</QuestionnaireChoice>
          <QuestionnaireChoice value="refactor">{t("examples.questionnaire.refactor")}</QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError />
      </QuestionnaireItem>

      <QuestionnaireItem
        name="constraints"
        onStatusChange={setConstraintStatus}
      >
        <QuestionnaireTitle>
          {t("visitor.areThereAnyImplementationConstraints")}
        </QuestionnaireTitle>
        <QuestionnaireDescription>
          {t("visitor.answerIfNeededOrIntentionallySkip")}
        </QuestionnaireDescription>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="no-dependencies">
            {t("visitor.doNotAddDependencies")}
          </QuestionnaireChoice>
          <QuestionnaireChoice value="no-migrations">
            {t("visitor.doNotChangeTheDatabase")}
          </QuestionnaireChoice>
          <QuestionnaireChoice value="preserve-api">
            {t("visitor.preserveThePublicApi")}
          </QuestionnaireChoice>
          <QuestionnaireInput
            aria-label={t("examples.questionnaire.anotherImplementationConstraint")}
            placeholder={t("examples.questionnaire.describeAnotherConstraint")}
          />
        </QuestionnaireChoices>
      </QuestionnaireItem>

      <QuestionnaireItem name="review" required>
        <QuestionnaireTitle>
          {t("visitor.howShouldTheWorkBeReviewed")}
        </QuestionnaireTitle>
        <QuestionnaireDescription>
          {t("visitor.chooseTheChecksTheAgentShould2")}
        </QuestionnaireDescription>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="tests">
            {t("visitor.runTheTestSuite")}
          </QuestionnaireChoice>
          <QuestionnaireChoice value="diff">
            {t("visitor.reviewTheFinalDiff")}
          </QuestionnaireChoice>
          <QuestionnaireChoice value="both">
            {t("visitor.testsAndDiffReview")}
          </QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError />
      </QuestionnaireItem>

      <QuestionnaireActions>
        <QuestionnairePrevious />
        <QuestionnaireSkip />
        <QuestionnaireNext>{t("common.next")}</QuestionnaireNext>
        <QuestionnaireSubmit>{t("examples.questionnaire.submitBrief")}</QuestionnaireSubmit>
      </QuestionnaireActions>
    </Questionnaire>
  )
}
