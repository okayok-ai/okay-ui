"use client"

import { useTranslations } from "@/lib/i18n/use-translations"

import * as React from "react"
import { toast } from "sonner"

import { Button } from "@/styles/radix-nova/ui/button"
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
  QuestionnaireSubmit,
  QuestionnaireTitle,
} from "@/styles/radix-nova/ui/questionnaire"

const items = [
  { name: "change", required: true },
  { name: "verification", required: true },
  { name: "notes" },
] as const

export function QuestionnaireResume() {
  const { t } = useTranslations()
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const answers = {
      change: formData.get("change"),
      verification: formData.getAll("verification"),
      notes: formData.get("notes"),
    }

    toast(t("examples.toast.draftUpdated"), {
      description: `${t("examples.questionnaire.migrationLabel")}: ${answers.change ?? t("examples.questionnaire.none")} · ${t("examples.questionnaire.verificationLabel")}: ${answers.verification.join(", ") || t("examples.questionnaire.none")} · ${t("examples.questionnaire.notesLabel")}: ${answers.notes || t("examples.questionnaire.none")}`,
    })
  }

  return (
    <Questionnaire
      className="mx-auto max-w-md"
      defaultItem="verification"
      items={items}
      onReset={() => toast(t("visitor.savedAnswersRestored"))}
      onSubmit={handleSubmit}
    >
      <QuestionnaireProgress />

      <QuestionnaireItem name="change" required>
        <QuestionnaireTitle>{t("examples.questionnaire.kindMigration")}</QuestionnaireTitle>
        <QuestionnaireDescription>
          {t("visitor.thisAnswerWasSavedDuringThe")}
        </QuestionnaireDescription>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="incremental" defaultChecked>
            {t("visitor.incrementalMigration")}
          </QuestionnaireChoice>
          <QuestionnaireChoice value="cutover">
            {t("visitor.singleCutover")}
          </QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError />
      </QuestionnaireItem>

      <QuestionnaireItem name="verification" multiple required>
        <QuestionnaireTitle>
          {t("visitor.howShouldTheMigrationBeVerified")}
        </QuestionnaireTitle>
        <QuestionnaireDescription>
          {t("visitor.theseChecksWereSelectedDuringThe")}
        </QuestionnaireDescription>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="tests" defaultChecked>
            {t("visitor.runMigrationTests")}
          </QuestionnaireChoice>
          <QuestionnaireChoice value="typecheck" defaultChecked>
            {t("visitor.runTheTypecheck")}
          </QuestionnaireChoice>
          <QuestionnaireChoice value="manual">
            {t("visitor.performAManualSmokeTest")}
          </QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError />
      </QuestionnaireItem>

      <QuestionnaireItem name="notes">
        <QuestionnaireTitle>
          {t("visitor.anythingElseTheAgentShouldRemember")}
        </QuestionnaireTitle>
        <QuestionnaireDescription>
          {t("visitor.thisNoteWasSavedWithThe")}
        </QuestionnaireDescription>
        <QuestionnaireInput
          aria-label={t("examples.questionnaire.savedMigrationNote")}
          defaultValue={t("examples.questionnaire.keepApi")}
        />
      </QuestionnaireItem>

      <QuestionnaireActions>
        <Button type="reset" variant="outline">
          {t("visitor.resetChanges")}
        </Button>
        <QuestionnairePrevious />
        <QuestionnaireNext>{t("common.next")}</QuestionnaireNext>
        <QuestionnaireSubmit>{t("examples.questionnaire.updateDraft")}</QuestionnaireSubmit>
      </QuestionnaireActions>
    </Questionnaire>
  )
}
