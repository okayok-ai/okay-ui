"use client"

import * as React from "react"
import { toast } from "sonner"

import { useCopy } from "@/lib/i18n/use-copy"
import { fillMessage } from "@/lib/i18n/messages"
import { useTranslations } from "@/lib/i18n/use-translations"
import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoices,
  QuestionnaireError,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnairePrevious,
  QuestionnaireProgress,
  QuestionnaireSubmit,
  QuestionnaireTitle,
} from "@/styles/radix-nova/ui/questionnaire"

const items = [
  { name: "scope", required: true },
  { name: "strategy", required: true },
  { name: "tests", required: true },
  { name: "delivery", required: true },
] as const

const choiceKeyByValue: Record<string, string> = {
  small: "examples.questionnaire.smallPatch",
  medium: "examples.questionnaire.featureSizedChange",
  large: "examples.questionnaire.crossPackageChange",
  single: "examples.questionnaire.singleCommit",
  logical: "examples.questionnaire.logicalCommits",
  squash: "examples.questionnaire.squashBeforeReview",
  targeted: "examples.questionnaire.targetedTests",
  package: "examples.questionnaire.packageSuite",
  workspace: "examples.questionnaire.fullWorkspace",
  patch: "examples.questionnaire.patchOnly",
  commit: "examples.questionnaire.committedLocally",
  branch: "examples.questionnaire.pushAReviewBranch",
}

/** 提交结果里的选项值换成当前语言；空值用「无」。 */
function submittedChoice(
  translate: (key: string, fallback?: string) => string,
  value: FormDataEntryValue | null
) {
  if (typeof value !== "string") {
    return translate("examples.questionnaire.none")
  }

  const choiceKey = choiceKeyByValue[value]
  return choiceKey ? translate(choiceKey) : value
}

export function QuestionnaireProgressExample() {
  const copyText = useCopy()

  const { t } = useTranslations()
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)

    toast(t("examples.questionnaire.pullRequestPlanReady"), {
      description: fillMessage(t("examples.questionnaire.submittedSummary"), {
        scope: submittedChoice(t, formData.get("scope")),
        commits: submittedChoice(t, formData.get("strategy")),
        tests: submittedChoice(t, formData.get("tests")),
        delivery: submittedChoice(t, formData.get("delivery")),
      }),
    })
  }

  return (
    <Questionnaire
      className="mx-auto max-w-md"
      defaultItem="scope"
      items={items}
      onSubmit={handleSubmit}
    >
      <QuestionnaireProgress
        className="w-full"
        render={(props, state) => {
          const label = fillMessage(copyText("Checkpoint {current} of {total}"), {
            current: String(state.current),
            total: String(state.total),
          })

          return (
            <div {...props} aria-valuetext={label}>
              <div className="mb-2 flex gap-1.5" aria-hidden="true">
                {Array.from({ length: state.total }, (_, index) => (
                  <span
                    key={index}
                    className={
                      index < state.current
                        ? "h-1.5 flex-1 rounded-full bg-primary"
                        : "h-1.5 flex-1 rounded-full bg-muted"
                    }
                  />
                ))}
              </div>
              <span>{label}</span>
            </div>
          )
        }}
      />

      <QuestionnaireItem name="scope" required>
        <QuestionnaireTitle>{t("examples.questionnaire.largeIsTheChange")}</QuestionnaireTitle>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="small">
            {t("examples.questionnaire.smallPatch")}
          </QuestionnaireChoice>
          <QuestionnaireChoice value="medium">
            {t("examples.questionnaire.featureSizedChange")}
          </QuestionnaireChoice>
          <QuestionnaireChoice value="large">
            {t("examples.questionnaire.crossPackageChange")}
          </QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError>{t("examples.questionnaire.chooseAnswerContinue")}</QuestionnaireError>
      </QuestionnaireItem>

      <QuestionnaireItem name="strategy" required>
        <QuestionnaireTitle>{t("examples.questionnaire.commitsBeOrganized")}</QuestionnaireTitle>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="single">
            {t("examples.questionnaire.singleCommit")}
          </QuestionnaireChoice>
          <QuestionnaireChoice value="logical">
            {t("examples.questionnaire.logicalCommits")}
          </QuestionnaireChoice>
          <QuestionnaireChoice value="squash">
            {t("examples.questionnaire.squashBeforeReview")}
          </QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError>{t("examples.questionnaire.chooseAnswerContinue")}</QuestionnaireError>
      </QuestionnaireItem>

      <QuestionnaireItem name="tests" required>
        <QuestionnaireTitle>{t("examples.questionnaire.testsShouldRun")}</QuestionnaireTitle>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="targeted">
            {t("examples.questionnaire.targetedTests")}
          </QuestionnaireChoice>
          <QuestionnaireChoice value="package">
            {t("examples.questionnaire.packageSuite")}
          </QuestionnaireChoice>
          <QuestionnaireChoice value="workspace">
            {t("examples.questionnaire.fullWorkspace")}
          </QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError>{t("examples.questionnaire.chooseAnswerContinue")}</QuestionnaireError>
      </QuestionnaireItem>

      <QuestionnaireItem name="delivery" required>
        <QuestionnaireTitle>{t("examples.questionnaire.workBeDelivered")}</QuestionnaireTitle>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="patch">
            {t("examples.questionnaire.patchOnly")}
          </QuestionnaireChoice>
          <QuestionnaireChoice value="commit">
            {t("examples.questionnaire.committedLocally")}
          </QuestionnaireChoice>
          <QuestionnaireChoice value="branch">
            {t("examples.questionnaire.pushAReviewBranch")}
          </QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError>{t("examples.questionnaire.chooseAnswerContinue")}</QuestionnaireError>
      </QuestionnaireItem>

      <QuestionnaireActions>
        <QuestionnairePrevious>{t("examples.previous")}</QuestionnairePrevious>
        <QuestionnaireNext>{t("common.next")}</QuestionnaireNext>
        <QuestionnaireSubmit>{t("examples.questionnaire.finishPlan")}</QuestionnaireSubmit>
      </QuestionnaireActions>
    </Questionnaire>
  )
}
