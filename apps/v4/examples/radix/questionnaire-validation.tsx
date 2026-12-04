"use client"

import { useCopy } from "@/lib/i18n/use-copy"

import { useTranslations } from "@/lib/i18n/use-translations"

import * as React from "react"
import { toast } from "sonner"
import { z } from "zod"

import {
  Card,
  CardAction,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/styles/radix-nova/ui/card"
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
  { name: "detail", required: true },
  { name: "audience", required: true },
] as const

const questionnaireSchema = z
  .object({
    detail: z.enum(["summary", "complete"]),
    audience: z.enum(["team", "public"]),
  })
  .superRefine((answers, context) => {
    if (answers.audience === "public" && answers.detail === "summary") {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        message:
          "Public answers need enough context. Choose a complete answer.",
        path: ["detail"],
      })
    }
  })

type QuestionnaireItemName = keyof z.infer<typeof questionnaireSchema>
type QuestionnaireErrors = Partial<Record<QuestionnaireItemName, string>>

function ValidationProgress() {
  return (
    <QuestionnaireProgress
      className="min-w-0"
      render={(props, state) => (
        <div {...props}>
          {state.current} / {state.total}
        </div>
      )}
    />
  )
}

const choiceKeyByField: Record<string, Record<string, string>> = {
  detail: {
    "summary": "visitor.conciseSummary",
    "complete": "visitor.completeAnswer",
  },
  audience: {
    "team": "visitor.myTeam",
    "public": "visitor.publicAudience",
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

export function QuestionnaireValidation() {
  const { t } = useTranslations()
  const copyText = useCopy()
  const [item, setItem] = React.useState("detail")
  const [errors, setErrors] = React.useState<QuestionnaireErrors>({})

  function clearError(name: QuestionnaireItemName) {
    setErrors((currentErrors) => {
      if (!currentErrors[name]) {
        return currentErrors
      }

      const nextErrors = { ...currentErrors }
      delete nextErrors[name]
      return nextErrors
    })
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const result = questionnaireSchema.safeParse(
      Object.fromEntries(new FormData(event.currentTarget))
    )

    if (result.success) {
      setErrors({})
      toast(t("examples.toast.agentResponse"), {
        description: `${t("examples.questionnaire.detailLabel")}: ${submittedChoice(t, result.data.detail, "detail")} · ${t("examples.questionnaire.audienceLabel")}: ${submittedChoice(t, result.data.audience, "audience")}`,
      })
      return
    }

    const nextErrors: QuestionnaireErrors = {}

    for (const issue of result.error.issues) {
      const name = issue.path[0]

      if ((name === "detail" || name === "audience") && !nextErrors[name]) {
        nextErrors[name] = issue.message
      }
    }

    const firstInvalidItem = result.error.issues[0]?.path[0]

    setErrors(nextErrors)

    if (firstInvalidItem === "detail" || firstInvalidItem === "audience") {
      setItem(firstInvalidItem)
    }
  }

  return (
    <Questionnaire
      className="mx-auto max-w-md"
      item={item}
      items={items}
      onItemChange={setItem}
      onSubmit={handleSubmit}
    >
      <Card className="w-full">
        <QuestionnaireItem
          invalid={Boolean(errors.detail)}
          name="detail"
          required
        >
          <CardHeader>
            <QuestionnaireTitle>
              {t("visitor.howMuchDetailShouldTheAnswer")}
            </QuestionnaireTitle>
            <QuestionnaireDescription>
              {t("visitor.chooseTheResponseDepth")}
            </QuestionnaireDescription>
            <CardAction>
              <ValidationProgress />
            </CardAction>
          </CardHeader>
          <CardContent>
            <QuestionnaireChoices>
              <QuestionnaireChoice
                value="summary"
                onChange={() => clearError("detail")}
              >
                {t("visitor.conciseSummary")}
              </QuestionnaireChoice>
              <QuestionnaireChoice
                value="complete"
                onChange={() => clearError("detail")}
              >
                {t("visitor.completeAnswer")}
              </QuestionnaireChoice>
            </QuestionnaireChoices>
            <QuestionnaireError>{errors.detail && copyText(errors.detail)}</QuestionnaireError>
          </CardContent>
        </QuestionnaireItem>

        <QuestionnaireItem
          invalid={Boolean(errors.audience)}
          name="audience"
          required
        >
          <CardHeader>
            <QuestionnaireTitle>{t("examples.questionnaire.willReadTheAnswer")}</QuestionnaireTitle>
            <QuestionnaireDescription>
              {t("visitor.publicAnswersRequireCompleteContext")}
            </QuestionnaireDescription>
            <CardAction>
              <ValidationProgress />
            </CardAction>
          </CardHeader>
          <CardContent>
            <QuestionnaireChoices>
              <QuestionnaireChoice
                value="team"
                onChange={() => clearError("audience")}
              >
                {t("visitor.myTeam")}
              </QuestionnaireChoice>
              <QuestionnaireChoice
                value="public"
                onChange={() => clearError("audience")}
              >
                {t("visitor.publicAudience")}
              </QuestionnaireChoice>
            </QuestionnaireChoices>
            <QuestionnaireError>{errors.audience && copyText(errors.audience)}</QuestionnaireError>
          </CardContent>
        </QuestionnaireItem>

        <CardFooter>
          <QuestionnaireActions>
            <QuestionnairePrevious />
            <QuestionnaireNext>{t("common.next")}</QuestionnaireNext>
            <QuestionnaireSubmit>{t("examples.questionnaire.validateAnswers")}</QuestionnaireSubmit>
          </QuestionnaireActions>
        </CardFooter>
      </Card>
    </Questionnaire>
  )
}
