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

export function QuestionnaireAnimated() {
  const { t } = useTranslations()
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)

    toast(t("examples.toast.workflowSaved"), {
      description: `${t("examples.questionnaire.taskLabel")}: ${formData.get("task") ?? t("examples.questionnaire.none")} · ${t("examples.questionnaire.reviewLabel")}: ${formData.get("review") ?? t("examples.questionnaire.none")} · ${t("examples.questionnaire.deliveryLabel")}: ${formData.get("delivery") ?? t("examples.questionnaire.none")}`,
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
