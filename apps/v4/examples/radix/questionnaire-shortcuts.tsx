"use client"

import { useTranslations } from "@/lib/i18n/use-translations"

import * as React from "react"
import { toast } from "sonner"

import {
  NativeSelect,
  NativeSelectOption,
} from "@/styles/radix-nova/ui/native-select"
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
    choices: [{ value: "inspect" }, { value: "tests" }, { value: "patch" }],
    name: "action",
    required: true,
  },
] as const

type ShortcutMode = React.ComponentProps<typeof Questionnaire>["shortcuts"]

const choiceKeyByField: Record<string, Record<string, string>> = {
  action: {
    "inspect": "visitor.inspectTheImplementation",
    "tests": "visitor.runTheRelevantTests",
    "patch": "visitor.prepareThePatch",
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

export function QuestionnaireShortcuts() {
  const { t } = useTranslations()
  const [shortcuts, setShortcuts] = React.useState<ShortcutMode>("letters")

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const action = new FormData(event.currentTarget).get("action")

    toast(t("examples.toast.nextAction"), {
      description: `${t("examples.questionnaire.actionLabel")}: ${submittedChoice(t, action, "action")} · ${t("examples.questionnaire.shortcutsLabel")}: ${shortcuts === "letters" ? t("examples.questionnaire.letters") : shortcuts === "numbers" ? t("examples.questionnaire.numbers") : t("examples.questionnaire.noShortcuts")}`,
    })
  }

  return (
    <div className="relative mx-auto flex h-full w-full max-w-md flex-col">
      <NativeSelect
        aria-label={t("examples.questionnaire.shortcutStyle")}
        className="absolute end-0 top-0"
        value={shortcuts ?? "none"}
        onChange={(event) => {
          const value = event.target.value
          setShortcuts(
            value === "letters" || value === "numbers" ? value : undefined
          )
        }}
      >
        <NativeSelectOption value="none">{t("examples.questionnaire.noShortcuts")}</NativeSelectOption>
        <NativeSelectOption value="letters">{t("examples.questionnaire.letters")}</NativeSelectOption>
        <NativeSelectOption value="numbers">{t("examples.questionnaire.numbers")}</NativeSelectOption>
      </NativeSelect>

      <Questionnaire
        className="mt-auto"
        items={items}
        shortcuts={shortcuts}
        onSubmit={handleSubmit}
      >
        <QuestionnaireItem name="action" required>
          <QuestionnaireTitle>
            {t("examples.questionnaire.agentDoNext")}
          </QuestionnaireTitle>
          <QuestionnaireDescription>
            {t("visitor.useTheDisplayedShortcutOrNavigate")}
          </QuestionnaireDescription>
          <QuestionnaireChoices>
            <QuestionnaireChoice value="inspect">
              {t("visitor.inspectTheImplementation")}
            </QuestionnaireChoice>
            <QuestionnaireChoice value="tests">
              {t("visitor.runTheRelevantTests")}
            </QuestionnaireChoice>
            <QuestionnaireChoice value="patch">
              {t("visitor.prepareThePatch")}
            </QuestionnaireChoice>
          </QuestionnaireChoices>
          <QuestionnaireError />
        </QuestionnaireItem>

        <QuestionnaireActions>
          <QuestionnaireSubmit>{t("examples.questionnaire.confirmAction")}</QuestionnaireSubmit>
        </QuestionnaireActions>
      </Questionnaire>
    </div>
  )
}
