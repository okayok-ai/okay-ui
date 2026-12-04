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
  {
    choices: [
      { value: "tool-calls" },
      { value: "approvals" },
      { value: "handoffs" },
    ],
    name: "direction",
    required: true,
  },
  {
    choices: [
      { value: "progress" },
      { value: "decisions" },
      { value: "risks" },
      { value: "next-step" },
    ],
    name: "signals",
  },
  {
    choices: [{ value: "now" }, { value: "next-cycle" }, { value: "backlog" }],
    name: "timing",
    required: true,
  },
] as const

const choiceKeyByField: Record<string, Record<string, string>> = {
  direction: {
    "tool-calls": "examples.questionnaire.toolCallTimeline",
    "approvals": "examples.questionnaire.approvalCheckpoints",
    "handoffs": "examples.questionnaire.subAgentHandoffs",
  },
  signals: {
    "progress": "examples.shared.progress",
    "decisions": "examples.questionnaire.decisions",
    "risks": "examples.questionnaire.risks",
    "next-step": "examples.questionnaire.nextStep",
  },
  timing: {
    "now": "examples.questionnaire.startNow",
    "next-cycle": "visitor.nextDevelopmentCycle",
    "backlog": "visitor.addItToTheBacklog",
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

export function QuestionnaireDemo() {
  const { t } = useTranslations()
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const answers = {
      direction: formData.get("direction"),
      signals: formData.getAll("signals"),
      timing: formData.get("timing"),
    }

    toast(t("examples.questionnaire.planSaved"), {
      description: `${t("examples.questionnaire.directionLabel")}: ${submittedChoice(t, answers.direction, "direction")} · ${t("examples.questionnaire.progressSignals")}: ${submittedChoice(t, answers.signals, "signals")} · ${t("examples.questionnaire.timingLabel")}: ${submittedChoice(t, answers.timing, "timing")}`,
    })
  }

  return (
    <Questionnaire
      className="mx-auto max-w-md"
      defaultItem="direction"
      items={items}
      shortcuts="letters"
      onSubmit={handleSubmit}
    >
      <QuestionnaireProgress />

      <QuestionnaireItem name="direction" required>
        <QuestionnaireTitle>
          {t("visitor.whatShouldTheAgentBuildNext")}
        </QuestionnaireTitle>
        <QuestionnaireDescription>
          {t("visitor.chooseADirectionOrDescribeAnother")}
        </QuestionnaireDescription>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="tool-calls">
            <span className="font-medium">{t("examples.questionnaire.toolCallTimeline")}</span>
            <span className="text-muted-foreground">
              {t("visitor.showWhatTheAgentRanAnd")}
            </span>
          </QuestionnaireChoice>
          <QuestionnaireChoice value="approvals">
            <span className="font-medium">{t("examples.questionnaire.approvalCheckpoints")}</span>
            <span className="text-muted-foreground">
              {t("visitor.askBeforeSensitiveOrDestructiveActions")}
            </span>
          </QuestionnaireChoice>
          <QuestionnaireChoice value="handoffs">
            <span className="font-medium">{t("examples.questionnaire.subAgentHandoffs")}</span>
            <span className="text-muted-foreground">
              {t("visitor.makeDelegatedWorkAndResultsEasier")}
            </span>
          </QuestionnaireChoice>
          <QuestionnaireInput
            aria-label={t("examples.questionnaire.anotherAgentFeature")}
            placeholder={t("examples.questionnaire.describeAnotherFeature")}
          />
        </QuestionnaireChoices>
        <QuestionnaireError />
      </QuestionnaireItem>

      <QuestionnaireItem name="signals" multiple>
        <QuestionnaireTitle>
          {t("examples.questionnaire.everyProgressUpdateInclude")}
        </QuestionnaireTitle>
        <QuestionnaireDescription>
          {t("examples.questionnaire.selectAllApplySkip")}
        </QuestionnaireDescription>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="progress">{t("examples.shared.progress")}</QuestionnaireChoice>
          <QuestionnaireChoice value="decisions">{t("examples.questionnaire.decisions")}</QuestionnaireChoice>
          <QuestionnaireChoice value="risks">{t("examples.questionnaire.risks")}</QuestionnaireChoice>
          <QuestionnaireChoice value="next-step">{t("examples.questionnaire.nextStep")}</QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError />
      </QuestionnaireItem>

      <QuestionnaireItem name="timing" required>
        <QuestionnaireTitle>{t("examples.questionnaire.workBegin")}</QuestionnaireTitle>
        <QuestionnaireDescription>
          {t("visitor.chooseWhenTheAgentShouldBegin")}
        </QuestionnaireDescription>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="now">{t("examples.questionnaire.startNow")}</QuestionnaireChoice>
          <QuestionnaireChoice value="next-cycle">
            {t("visitor.nextDevelopmentCycle")}
          </QuestionnaireChoice>
          <QuestionnaireChoice value="backlog">
            {t("visitor.addItToTheBacklog")}
          </QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError />
      </QuestionnaireItem>

      <QuestionnaireActions>
        <QuestionnairePrevious />
        <QuestionnaireSkip />
        <QuestionnaireNext>{t("common.next")}</QuestionnaireNext>
        <QuestionnaireSubmit>{t("examples.questionnaire.savePlan")}</QuestionnaireSubmit>
      </QuestionnaireActions>
    </Questionnaire>
  )
}
