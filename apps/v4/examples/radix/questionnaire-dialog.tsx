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

export function QuestionnaireDialog() {
  const { t } = useTranslations()
  const [open, setOpen] = React.useState(false)

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)

    setOpen(false)
    toast(t("examples.toast.clarificationSent"), {
      description: `${t("examples.questionnaire.scopeLabel")}: ${formData.get("scope") ?? t("examples.questionnaire.none")} · ${t("examples.questionnaire.verificationLabel")}: ${formData.get("tests") ?? t("examples.questionnaire.none")}`,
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
