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
  { name: "scope", required: true },
  { name: "checks", required: true },
  { name: "output", required: true },
] as const

const itemLabels: Record<string, string> = {
  scope: "Change scope",
  checks: "Verification",
  output: "Final output",
}

export function QuestionnaireControlled() {
  const { t } = useTranslations()
  const [item, setItem] = React.useState("scope")

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)

    toast(t("examples.toast.workflowConfigured"), {
      description: `${t("examples.questionnaire.scopeLabel")}: ${formData.get("scope") ?? t("examples.questionnaire.none")} · ${t("examples.questionnaire.verificationLabel")}: ${formData.get("checks") ?? t("examples.questionnaire.none")} · ${t("examples.questionnaire.outputLabel")}: ${formData.get("output") ?? t("examples.questionnaire.none")}`,
    })
  }

  return (
    <div className="relative mx-auto flex h-full w-full max-w-md flex-col">
      <p
        className="absolute end-0 top-0 text-sm text-muted-foreground"
        role="status"
      >
        Current checkpoint: {itemLabels[item]}
      </p>

      <Questionnaire
        className="mt-auto"
        item={item}
        items={items}
        onItemChange={setItem}
        onSubmit={handleSubmit}
      >
        <QuestionnaireProgress />

        <QuestionnaireItem name="scope" required>
          <QuestionnaireTitle>{t("examples.questionnaire.mayTheAgentChange")}</QuestionnaireTitle>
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
          <QuestionnaireError />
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
          <QuestionnaireError />
        </QuestionnaireItem>

        <QuestionnaireItem name="output" required>
          <QuestionnaireTitle>
            What should the agent return when finished?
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
          <QuestionnaireError />
        </QuestionnaireItem>

        <QuestionnaireActions>
          <QuestionnairePrevious />
          <QuestionnaireNext>{t("common.next")}</QuestionnaireNext>
          <QuestionnaireSubmit>{t("examples.questionnaire.saveWorkflow")}</QuestionnaireSubmit>
        </QuestionnaireActions>
      </Questionnaire>
    </div>
  )
}
