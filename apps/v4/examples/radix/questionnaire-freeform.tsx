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
  QuestionnaireSubmit,
  QuestionnaireTitle,
} from "@/styles/radix-nova/ui/questionnaire"

const items = [
  {
    choices: [
      { value: "incremental" },
      { value: "module" },
      { value: "rewrite" },
    ],
    name: "approach",
    required: true,
  },
] as const

export function QuestionnaireFreeform() {
  const { t } = useTranslations()
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const approach = new FormData(event.currentTarget).get("approach")

    toast(t("examples.toast.approachSelected"), {
      description: `${t("examples.questionnaire.approachLabel")}: ${approach ?? t("examples.questionnaire.none")}`,
    })
  }

  return (
    <Questionnaire
      className="mx-auto max-w-md"
      items={items}
      shortcuts="letters"
      onSubmit={handleSubmit}
    >
      <QuestionnaireItem name="approach" required>
        <QuestionnaireTitle>
          {t("visitor.howShouldTheAgentApproachThis")}
        </QuestionnaireTitle>
        <QuestionnaireDescription>
          {t("visitor.chooseAStrategyOrWriteA")}
        </QuestionnaireDescription>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="incremental">
            {t("visitor.makeTheSmallestSafeChange")}
          </QuestionnaireChoice>
          <QuestionnaireChoice value="module">
            {t("visitor.refactorOneModuleAtATime")}
          </QuestionnaireChoice>
          <QuestionnaireChoice value="rewrite">
            {t("visitor.replaceTheImplementationCompletely")}
          </QuestionnaireChoice>
          <QuestionnaireInput
            aria-label={t("examples.questionnaire.anotherRefactoringApproach")}
            placeholder={t("examples.questionnaire.describeAnotherApproach")}
          />
        </QuestionnaireChoices>
        <QuestionnaireError />
      </QuestionnaireItem>

      <QuestionnaireActions>
        <QuestionnaireSubmit>{t("examples.questionnaire.useThisApproach")}</QuestionnaireSubmit>
      </QuestionnaireActions>
    </Questionnaire>
  )
}
