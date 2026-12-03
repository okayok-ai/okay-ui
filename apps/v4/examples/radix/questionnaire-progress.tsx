"use client"

import * as React from "react"
import { toast } from "sonner"

import { useCopy } from "@/lib/i18n/use-copy"
import { useTranslations } from "@/lib/i18n/use-translations"
import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoices,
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
  { name: "strategy", required: true },
  { name: "tests", required: true },
  { name: "delivery", required: true },
] as const

const choiceKeyByValue: Record<string, string> = {
  small: "examples.pb6139046",
  medium: "examples.p2500f446",
  large: "examples.p415498e7",
  single: "examples.p3a648e63",
  logical: "examples.pb5fa625b",
  squash: "examples.p9e39434b",
  targeted: "examples.p53efaf24",
  package: "examples.p5ba37066",
  workspace: "examples.pe6b378d3",
  patch: "examples.p08317355",
  commit: "examples.p4bdc3c9f",
  branch: "examples.p7e5de4b8",
}

/** 提交结果里的选项值换成当前语言；空值用「无」。 */
function submittedChoice(
  translate: (key: string, fallback?: string) => string,
  value: FormDataEntryValue | null
) {
  if (typeof value !== "string") {
    return translate("examples.p6eef6648")
  }

  const choiceKey = choiceKeyByValue[value]
  return choiceKey ? translate(choiceKey) : value
}

export function QuestionnaireProgressExample() {
  const copyText = useCopy()

  const { t } = useTranslations()
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)

    toast(t("examples.p993f0299"), {
      description: t("examples.ped8cebc9")
        .replace("{scope}", submittedChoice(t, formData.get("scope")))
        .replace("{commits}", submittedChoice(t, formData.get("strategy")))
        .replace("{tests}", submittedChoice(t, formData.get("tests")))
        .replace("{delivery}", submittedChoice(t, formData.get("delivery"))),
    })
  }

  return (
    <Questionnaire
      className="mx-auto max-w-md"
      defaultItem="scope"
      items={items}
      onSubmit={handleSubmit}
    >
      <QuestionnaireProgress
        className="w-full"
        render={(props, state) => {
          const label = copyText("Checkpoint {current} of {total}")
            .replace("{current}", String(state.current))
            .replace("{total}", String(state.total))

          return (
            <div {...props} aria-valuetext={label}>
              <div className="mb-2 flex gap-1.5" aria-hidden="true">
                {Array.from({ length: state.total }, (_, index) => (
                  <span
                    key={index}
                    className={
                      index < state.current
                        ? "h-1.5 flex-1 rounded-full bg-primary"
                        : "h-1.5 flex-1 rounded-full bg-muted"
                    }
                  />
                ))}
              </div>
              <span>{label}</span>
            </div>
          )
        }}
      />

      <QuestionnaireItem name="scope" required>
        <QuestionnaireTitle>{t("examples.p598de5aa")}</QuestionnaireTitle>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="small">
            {t("examples.pb6139046")}
          </QuestionnaireChoice>
          <QuestionnaireChoice value="medium">
            {t("examples.p2500f446")}
          </QuestionnaireChoice>
          <QuestionnaireChoice value="large">
            {t("examples.p415498e7")}
          </QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError>{t("examples.p4f41b389")}</QuestionnaireError>
      </QuestionnaireItem>

      <QuestionnaireItem name="strategy" required>
        <QuestionnaireTitle>{t("examples.pf680bc83")}</QuestionnaireTitle>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="single">
            {t("examples.p3a648e63")}
          </QuestionnaireChoice>
          <QuestionnaireChoice value="logical">
            {t("examples.pb5fa625b")}
          </QuestionnaireChoice>
          <QuestionnaireChoice value="squash">
            {t("examples.p9e39434b")}
          </QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError>{t("examples.p4f41b389")}</QuestionnaireError>
      </QuestionnaireItem>

      <QuestionnaireItem name="tests" required>
        <QuestionnaireTitle>{t("examples.p3aad12cf")}</QuestionnaireTitle>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="targeted">
            {t("examples.p53efaf24")}
          </QuestionnaireChoice>
          <QuestionnaireChoice value="package">
            {t("examples.p5ba37066")}
          </QuestionnaireChoice>
          <QuestionnaireChoice value="workspace">
            {t("examples.pe6b378d3")}
          </QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError>{t("examples.p4f41b389")}</QuestionnaireError>
      </QuestionnaireItem>

      <QuestionnaireItem name="delivery" required>
        <QuestionnaireTitle>{t("examples.p81323599")}</QuestionnaireTitle>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="patch">
            {t("examples.p08317355")}
          </QuestionnaireChoice>
          <QuestionnaireChoice value="commit">
            {t("examples.p4bdc3c9f")}
          </QuestionnaireChoice>
          <QuestionnaireChoice value="branch">
            {t("examples.p7e5de4b8")}
          </QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError>{t("examples.p4f41b389")}</QuestionnaireError>
      </QuestionnaireItem>

      <QuestionnaireActions>
        <QuestionnairePrevious>{t("examples.previous")}</QuestionnairePrevious>
        <QuestionnaireNext>{t("common.next")}</QuestionnaireNext>
        <QuestionnaireSubmit>{t("examples.p54e34ac2")}</QuestionnaireSubmit>
      </QuestionnaireActions>
    </Questionnaire>
  )
}
