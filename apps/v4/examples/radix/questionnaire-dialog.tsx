"use client"

import { useTranslations } from "@/lib/i18n/use-translations"

import * as React from "react"
import { toast } from "sonner"

import { Button } from "@/styles/radix-nova/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/styles/radix-nova/ui/dialog"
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
  { name: "tests", required: true },
] as const

const choiceKeyByField: Record<string, Record<string, string>> = {
  scope: {
    "component": "visitor.componentOnly",
    "feature": "visitor.completeFeatureDirectory",
    "workspace": "visitor.anyRelatedWorkspaceFile",
  },
  tests: {
    "targeted": "examples.questionnaire.targetedTests",
    "package": "visitor.packageTests",
    "full": "visitor.fullWorkspaceVerification",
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

export function QuestionnaireDialog() {
  const { t } = useTranslations()
  const [open, setOpen] = React.useState(false)

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)

    setOpen(false)
    toast(t("examples.toast.clarificationSent"), {
      description: `${t("examples.questionnaire.scopeLabel")}: ${submittedChoice(t, formData.get("scope"), "scope")} · ${t("examples.questionnaire.verificationLabel")}: ${submittedChoice(t, formData.get("tests"), "tests")}`,
    })
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline">{t("examples.questionnaire.openClarification")}</Button>
      </DialogTrigger>
      <DialogContent>
        <Questionnaire
          defaultItem="scope"
          items={items}
          onSubmit={handleSubmit}
        >
          <QuestionnaireItem name="scope" required>
            <DialogHeader>
              <QuestionnaireProgress />
              <QuestionnaireTitle render={<DialogTitle />}>
                {t("visitor.whichFilesAreInScope")}
              </QuestionnaireTitle>
              <QuestionnaireDescription render={<DialogDescription />}>
                {t("visitor.chooseHowBroadlyTheAgentCan")}
              </QuestionnaireDescription>
            </DialogHeader>
            <QuestionnaireChoices>
              <QuestionnaireChoice value="component">
                {t("visitor.componentOnly")}
              </QuestionnaireChoice>
              <QuestionnaireChoice value="feature">
                {t("visitor.completeFeatureDirectory")}
              </QuestionnaireChoice>
              <QuestionnaireChoice value="workspace">
                {t("visitor.anyRelatedWorkspaceFile")}
              </QuestionnaireChoice>
            </QuestionnaireChoices>
            <QuestionnaireError />
          </QuestionnaireItem>

          <QuestionnaireItem name="tests" required>
            <DialogHeader>
              <QuestionnaireProgress />
              <QuestionnaireTitle render={<DialogTitle />}>
                {t("visitor.howMuchVerificationIsNeeded")}
              </QuestionnaireTitle>
              <QuestionnaireDescription render={<DialogDescription />}>
                {t("visitor.chooseTheChecksTheAgentShould")}
              </QuestionnaireDescription>
            </DialogHeader>
            <QuestionnaireChoices>
              <QuestionnaireChoice value="targeted">
                {t("examples.questionnaire.targetedTests")}
              </QuestionnaireChoice>
              <QuestionnaireChoice value="package">
                {t("visitor.packageTests")}
              </QuestionnaireChoice>
              <QuestionnaireChoice value="full">
                {t("visitor.fullWorkspaceVerification")}
              </QuestionnaireChoice>
            </QuestionnaireChoices>
            <QuestionnaireError />
          </QuestionnaireItem>

          <DialogFooter>
            <DialogClose asChild>
              <Button type="button" variant="outline">
                {t("common.cancel")}
              </Button>
            </DialogClose>
            <QuestionnaireActions>
              <QuestionnairePrevious />
              <QuestionnaireNext>{t("common.next")}</QuestionnaireNext>
              <QuestionnaireSubmit>{t("examples.questionnaire.sendAnswer")}</QuestionnaireSubmit>
            </QuestionnaireActions>
          </DialogFooter>
        </Questionnaire>
      </DialogContent>
    </Dialog>
  )
}
