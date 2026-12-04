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

export function QuestionnaireConditional() {
  const { t } = useTranslations()
  const [runtime, setRuntime] = React.useState("local")
  const items = React.useMemo(
    () => [
      { name: "runtime", required: true },
      {
        disabled: runtime !== "cloud",
        name: "environment",
        required: true,
      },
      { name: "approval", required: true },
    ],
    [runtime]
  )

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)

    toast(t("examples.toast.executionSaved"), {
      description: `${t("examples.questionnaire.runtimeLabel")}: ${formData.get("runtime") ?? t("examples.questionnaire.none")} · ${t("examples.questionnaire.environmentLabel")}: ${formData.get("environment") ?? t("examples.questionnaire.notApplicable")} · ${t("examples.questionnaire.approvalLabel")}: ${formData.get("approval") ?? t("examples.questionnaire.none")}`,
    })
  }

  return (
    <Questionnaire
      className="mx-auto max-w-md"
      defaultItem="runtime"
      items={items}
      onSubmit={handleSubmit}
    >
      <QuestionnaireProgress />

      <QuestionnaireItem name="runtime" required>
        <QuestionnaireTitle>{t("examples.questionnaire.agentRun")}</QuestionnaireTitle>
        <QuestionnaireDescription>
          {t("visitor.cloudRunsAddAnEnvironmentQuestion")}
        </QuestionnaireDescription>
        <QuestionnaireChoices>
          <QuestionnaireChoice
            checked={runtime === "local"}
            value="local"
            onChange={() => setRuntime("local")}
          >
            {t("visitor.localWorkspace")}
          </QuestionnaireChoice>
          <QuestionnaireChoice
            checked={runtime === "cloud"}
            value="cloud"
            onChange={() => setRuntime("cloud")}
          >
            {t("visitor.cloudWorkspace")}
          </QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError />
      </QuestionnaireItem>

      <QuestionnaireItem
        disabled={runtime !== "cloud"}
        name="environment"
        required
      >
        <QuestionnaireTitle>
          {t("visitor.whichCloudEnvironmentShouldItUse")}
        </QuestionnaireTitle>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="preview">{t("common.preview")}</QuestionnaireChoice>
          <QuestionnaireChoice value="staging">{t("examples.questionnaire.staging")}</QuestionnaireChoice>
          <QuestionnaireChoice value="isolated">
            {t("visitor.isolatedSandbox")}
          </QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError />
      </QuestionnaireItem>

      <QuestionnaireItem name="approval" required>
        <QuestionnaireTitle>
          {t("visitor.whenShouldTheAgentRequestApproval")}
        </QuestionnaireTitle>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="writes">
            {t("visitor.beforeWritingFiles")}
          </QuestionnaireChoice>
          <QuestionnaireChoice value="commands">
            {t("visitor.beforeRunningCommands")}
          </QuestionnaireChoice>
          <QuestionnaireChoice value="sensitive">
            {t("visitor.onlyForSensitiveActions")}
          </QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError />
      </QuestionnaireItem>

      <QuestionnaireActions>
        <QuestionnairePrevious />
        <QuestionnaireNext>{t("common.next")}</QuestionnaireNext>
        <QuestionnaireSubmit>{t("examples.questionnaire.saveExecutionPlan")}</QuestionnaireSubmit>
      </QuestionnaireActions>
    </Questionnaire>
  )
}
