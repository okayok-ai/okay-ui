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
  QuestionnaireSubmit,
  QuestionnaireTitle,
} from "@/styles/radix-nova/ui/questionnaire"

const items = [
  {
    choices: [
      { value: "source" },
      { value: "tests" },
      { value: "docs" },
      { value: "history" },
    ],
    name: "context",
    required: true,
  },
] as const

const choiceKeyByField: Record<string, Record<string, string>> = {
  context: {
    "source": "visitor.relevantSourceFiles",
    "tests": "visitor.existingTests",
    "docs": "visitor.architectureDocumentation",
    "history": "visitor.recentCommitHistory",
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

export function QuestionnaireMultiple() {
  const { t } = useTranslations()
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const context = new FormData(event.currentTarget).getAll("context")

    toast(t("examples.toast.contextSelected"), {
      description: `${t("examples.questionnaire.contextLabel")}: ${submittedChoice(t, context, "context")}`,
    })
  }

  return (
    <Questionnaire
      className="mx-auto max-w-md"
      items={items}
      shortcuts="letters"
      onSubmit={handleSubmit}
    >
      <QuestionnaireItem name="context" multiple required>
        <QuestionnaireTitle>
          {t("visitor.whatContextShouldTheAgentInspect")}
        </QuestionnaireTitle>
        <QuestionnaireDescription>
          {t("visitor.selectEverySourceThatMayAffect")}
        </QuestionnaireDescription>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="source">
            {t("visitor.relevantSourceFiles")}
          </QuestionnaireChoice>
          <QuestionnaireChoice value="tests">
            {t("visitor.existingTests")}
          </QuestionnaireChoice>
          <QuestionnaireChoice value="docs">
            {t("visitor.architectureDocumentation")}
          </QuestionnaireChoice>
          <QuestionnaireChoice value="history">
            {t("visitor.recentCommitHistory")}
          </QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError />
      </QuestionnaireItem>

      <QuestionnaireActions>
        <QuestionnaireSubmit>{t("examples.questionnaire.shareContext")}</QuestionnaireSubmit>
      </QuestionnaireActions>
    </Questionnaire>
  )
}
