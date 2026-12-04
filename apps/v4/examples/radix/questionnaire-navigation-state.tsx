"use client"

import { useTranslations } from "@/lib/i18n/use-translations"

import * as React from "react"
import type { QuestionnaireItemStatus } from "@shadcn/react/questionnaire"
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
  { name: "permission", required: true },
  { name: "verification", required: true },
] as const

type ItemName = "permission" | "verification"

const choiceKeyByField: Record<string, Record<string, string>> = {
  permission: {
    "files": "examples.questionnaire.projectFiles",
    "tests": "visitor.projectFilesAndTests",
    "config": "visitor.filesTestsAndConfiguration",
  },
  verification: {
    "tests": "examples.questionnaire.tests",
    "types": "visitor.testsAndTypes",
    "all": "visitor.testsTypesAndVisualQa",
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

export function QuestionnaireNavigationState() {
  const { t } = useTranslations()
  const [item, setItem] = React.useState<ItemName>("permission")
  const [statuses, setStatuses] = React.useState<
    Record<ItemName, QuestionnaireItemStatus>
  >({
    permission: "unanswered",
    verification: "unanswered",
  })
  const unanswered = statuses[item] === "unanswered"

  function setStatus(name: ItemName, status: QuestionnaireItemStatus) {
    setStatuses((current) => ({ ...current, [name]: status }))
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)

    toast(t("examples.toast.permissionsSaved"), {
      description: `${t("examples.questionnaire.permissionLabel")}: ${submittedChoice(t, formData.get("permission"), "permission")} · ${t("examples.questionnaire.verificationLabel")}: ${submittedChoice(t, formData.get("verification"), "verification")}`,
    })
  }

  return (
    <Questionnaire
      className="mx-auto max-w-md"
      item={item}
      items={items}
      onItemChange={(nextItem) => setItem(nextItem as ItemName)}
      onSubmit={handleSubmit}
    >
      <QuestionnaireProgress />

      <QuestionnaireItem
        name="permission"
        required
        onStatusChange={(status) => setStatus("permission", status)}
      >
        <QuestionnaireTitle>{t("examples.questionnaire.mayTheAgentModify")}</QuestionnaireTitle>
        <QuestionnaireDescription>
          {t("visitor.nextIsIntentionallyDisabledUntilAn")}
        </QuestionnaireDescription>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="files">{t("examples.questionnaire.projectFiles")}</QuestionnaireChoice>
          <QuestionnaireChoice value="tests">
            {t("visitor.projectFilesAndTests")}
          </QuestionnaireChoice>
          <QuestionnaireChoice value="config">
            {t("visitor.filesTestsAndConfiguration")}
          </QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError />
      </QuestionnaireItem>

      <QuestionnaireItem
        name="verification"
        required
        onStatusChange={(status) => setStatus("verification", status)}
      >
        <QuestionnaireTitle>
          {t("visitor.whatMustPassBeforeCompletion")}
        </QuestionnaireTitle>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="tests">{t("examples.questionnaire.tests")}</QuestionnaireChoice>
          <QuestionnaireChoice value="types">
            {t("visitor.testsAndTypes")}
          </QuestionnaireChoice>
          <QuestionnaireChoice value="all">
            {t("visitor.testsTypesAndVisualQa")}
          </QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError />
      </QuestionnaireItem>

      <QuestionnaireActions>
        <QuestionnairePrevious />
        <QuestionnaireNext
          className="data-[status=unanswered]:opacity-50"
          disabled={unanswered}
          variant="secondary"
        >
          {t("examples.next")}
        </QuestionnaireNext>
        <QuestionnaireSubmit disabled={unanswered}>
          {t("visitor.savePermissions")}
        </QuestionnaireSubmit>
      </QuestionnaireActions>
    </Questionnaire>
  )
}
