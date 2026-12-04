"use client"

import * as React from "react"
import { toast } from "sonner"

import { fillMessage } from "@/lib/i18n/messages"
import { useTranslations } from "@/lib/i18n/use-translations"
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
  { name: "scope", required: true },
  { name: "checks", required: true },
  { name: "output", required: true },
] as const

const itemLabelKeys: Record<string, string> = {
  scope: "examples.questionnaire.changeScope",
  checks: "examples.questionnaire.verificationLabel",
  output: "examples.questionnaire.finalOutput",
}

const choiceKeyByField: Record<string, Record<string, string>> = {
  scope: {
    component: "visitor.onlyTheTargetComponent",
    tests: "visitor.componentAndRelatedTests",
    feature: "visitor.theCompleteFeatureArea",
  },
  checks: {
    targeted: "examples.questionnaire.targetedTests",
    package: "visitor.packageTestsAndTypecheck",
    full: "visitor.fullWorkspaceVerification",
  },
  output: {
    summary: "visitor.conciseSummary",
    diff: "visitor.summaryWithChangedFiles",
    handoff: "visitor.detailedImplementationHandoff",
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
    return picked.length > 0
      ? picked.join("、")
      : translate("examples.questionnaire.none")
  }
  if (typeof value !== "string" || value === "") {
    return translate("examples.questionnaire.none")
  }
  const choiceKey = labels[value]
  return choiceKey ? translate(choiceKey) : value
}

export function QuestionnaireControlled() {
  const { t } = useTranslations()
  const [item, setItem] = React.useState("scope")

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)

    toast(t("examples.toast.workflowConfigured"), {
      description: `${t("examples.questionnaire.scopeLabel")}: ${submittedChoice(t, formData.get("scope"), "scope")} · ${t("examples.questionnaire.verificationLabel")}: ${submittedChoice(t, formData.get("checks"), "checks")} · ${t("examples.questionnaire.outputLabel")}: ${submittedChoice(t, formData.get("output"), "output")}`,
    })
  }

  return (
    <div className="relative mx-auto flex h-full w-full max-w-md flex-col">
      <p
        className="absolute end-0 top-0 text-sm text-muted-foreground"
        role="status"
      >
        {fillMessage(t("examples.questionnaire.currentCheckpoint"), {
          name: t(itemLabelKeys[item]),
        })}
      </p>

      <Questionnaire
        className="mt-auto"
        item={item}
        items={items}
        onItemChange={setItem}
        onSubmit={handleSubmit}
      >
        <QuestionnaireProgress
          render={(props, state) => {
            const label = fillMessage(
              t("ui.questionnaireProgress.checkpointOfTotal"),
              { current: state.current, total: state.total }
            )

            return (
              <div {...props} aria-valuetext={label}>
                {label}
              </div>
            )
          }}
        />

        <QuestionnaireItem name="scope" required>
          <QuestionnaireTitle>
            {t("examples.questionnaire.mayTheAgentChange")}
          </QuestionnaireTitle>
          <QuestionnaireDescription>
            {t("visitor.theHostStoresTheActiveCheckpoint")}
          </QuestionnaireDescription>
          <QuestionnaireChoices>
            <QuestionnaireChoice value="component">
              {t("visitor.onlyTheTargetComponent")}
            </QuestionnaireChoice>
            <QuestionnaireChoice value="tests">
              {t("visitor.componentAndRelatedTests")}
            </QuestionnaireChoice>
            <QuestionnaireChoice value="feature">
              {t("visitor.theCompleteFeatureArea")}
            </QuestionnaireChoice>
          </QuestionnaireChoices>
          <QuestionnaireError>
            {t("examples.questionnaire.chooseAnswerContinue")}
          </QuestionnaireError>
        </QuestionnaireItem>

        <QuestionnaireItem name="checks" required>
          <QuestionnaireTitle>
            {t("visitor.whichVerificationLevelShouldItUse")}
          </QuestionnaireTitle>
          <QuestionnaireChoices>
            <QuestionnaireChoice value="targeted">
              {t("examples.questionnaire.targetedTests")}
            </QuestionnaireChoice>
            <QuestionnaireChoice value="package">
              {t("visitor.packageTestsAndTypecheck")}
            </QuestionnaireChoice>
            <QuestionnaireChoice value="full">
              {t("visitor.fullWorkspaceVerification")}
            </QuestionnaireChoice>
          </QuestionnaireChoices>
          <QuestionnaireError>
            {t("examples.questionnaire.chooseAnswerContinue")}
          </QuestionnaireError>
        </QuestionnaireItem>

        <QuestionnaireItem name="output" required>
          <QuestionnaireTitle>
            {t("examples.questionnaire.whatShouldTheAgentReturn")}
          </QuestionnaireTitle>
          <QuestionnaireChoices>
            <QuestionnaireChoice value="summary">
              {t("visitor.conciseSummary")}
            </QuestionnaireChoice>
            <QuestionnaireChoice value="diff">
              {t("visitor.summaryWithChangedFiles")}
            </QuestionnaireChoice>
            <QuestionnaireChoice value="handoff">
              {t("visitor.detailedImplementationHandoff")}
            </QuestionnaireChoice>
          </QuestionnaireChoices>
          <QuestionnaireError>
            {t("examples.questionnaire.chooseAnswerContinue")}
          </QuestionnaireError>
        </QuestionnaireItem>

        <QuestionnaireActions>
          <QuestionnairePrevious>
            {t("examples.previous")}
          </QuestionnairePrevious>
          <QuestionnaireNext>{t("common.next")}</QuestionnaireNext>
          <QuestionnaireSubmit>
            {t("examples.questionnaire.saveWorkflow")}
          </QuestionnaireSubmit>
        </QuestionnaireActions>
      </Questionnaire>
    </div>
  )
}
