"use client"

import * as React from "react"
import { toast } from "sonner"

import { fillMessage } from "@/lib/i18n/messages"
import { useCopy } from "@/lib/i18n/use-copy"
import { useTranslations } from "@/lib/i18n/use-translations"
import {
  Example,
  ExampleWrapper,
} from "@/registry/bases/radix/components/example"
import { Button } from "@/registry/bases/radix/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/registry/bases/radix/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/registry/bases/radix/ui/dialog"
import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoiceDescription,
  QuestionnaireChoices,
  QuestionnaireDescription,
  QuestionnaireError,
  QuestionnaireInput,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnairePrevious,
  QuestionnaireProgress,
  QuestionnaireSkip,
  QuestionnaireSubmit,
  QuestionnaireTitle,
} from "@/registry/bases/radix/ui/questionnaire"

const questionnaireItems = [
  {
    choices: [
      { value: "delegation" },
      { value: "questions" },
      { value: "both" },
    ],
    name: "direction",
    required: true,
  },
  {
    choices: [
      { value: "progress" },
      { value: "decisions" },
      { value: "risks" },
    ],
    name: "signals",
  },
  {
    choices: [{ value: "week" }, { value: "cycle" }, { value: "later" }],
    name: "timing",
    required: true,
  },
] as const

const taskItems = [
  {
    choices: [
      { value: "inspect" },
      { value: "implement" },
      { value: "review" },
    ],
    name: "task",
    required: true,
  },
] as const

const planItems = [
  {
    choices: [
      { value: "plus" },
      { value: "pro" },
      { value: "enterprise", disabled: true },
    ],
    name: "plan",
    required: true,
  },
] as const

const answerKeyByValue: Record<string, string> = {
  delegation: "examples.questionnaire.subAgentDelegation",
  questions: "examples.questionnaire.questionPrompts",
  both: "examples.questionnaire.bothTogether",
  progress: "examples.shared.progress",
  decisions: "examples.questionnaire.decisions",
  risks: "examples.questionnaire.risks",
  week: "examples.questionnaire.thisWeek",
  cycle: "examples.questionnaire.nextCycle",
  later: "examples.questionnaire.revisitLater",
  inspect: "examples.questionnaire.inspectTheCodebase",
  implement: "examples.questionnaire.implementTheChange",
  review: "examples.questionnaire.reviewTheResult",
}

/** 选项值换成当前语言。空值用「无」，不认识的值保持原文。 */
function answerLabel(
  translate: (messageKey: string, fallback?: string) => string,
  value: FormDataEntryValue | null
) {
  if (typeof value !== "string") {
    return translate("examples.questionnaire.none")
  }

  const answerKey = answerKeyByValue[value]
  return answerKey ? translate(answerKey) : value
}

/** 问卷示例的题目文案，以及提交后的提示。 */
function useQuestionnaireForm() {
  const { locale, t } = useTranslations()

  function submitQuestionnaire(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const signals = formData
      .getAll("signals")
      .map((value) => answerLabel(t, value))
    const separator = locale === "zh" ? "、" : ", "

    toast(t("examples.questionnaire.submitted"), {
      description: fillMessage(t("examples.questionnaire.answerSummary"), {
        direction: answerLabel(t, formData.get("direction")),
        signals:
          signals.length > 0
            ? signals.join(separator)
            : t("examples.questionnaire.none"),
        timing: answerLabel(t, formData.get("timing")),
      }),
    })
  }

  return { submitQuestionnaire, t }
}

function LocalizedQuestionnaireProgress(
  props: React.ComponentProps<typeof QuestionnaireProgress>
) {
  const copyText = useCopy()

  return (
    <QuestionnaireProgress
      {...props}
      render={(renderProps, state) => {
        const label = fillMessage(copyText("Question {current} of {total}"), {
          current: String(state.current),
          total: String(state.total),
        })
        const progressLabel = copyText("Questionnaire progress")

        return (
          <span
            {...renderProps}
            aria-label={progressLabel}
            aria-valuetext={label}
          >
            {label}
          </span>
        )
      }}
    />
  )
}

export default function QuestionnaireExample() {
  return (
    <ExampleWrapper>
      <QuestionnaireStandalone />
      <QuestionnaireCard />
      <QuestionnaireDialog />
      <QuestionnaireNoDescription />
      <QuestionnaireDisabled />
    </ExampleWrapper>
  )
}

function QuestionnaireDisabled() {
  const { t, submitQuestionnaire } = useQuestionnaireForm()

  return (
    <Example title={t("examples.disabled")} containerClassName="md:col-span-2">
      <Questionnaire
        className="mx-auto max-w-lg"
        defaultItem="plan"
        items={planItems}
        onSubmit={submitQuestionnaire}
      >
        <QuestionnaireItem name="plan" required>
          <QuestionnaireTitle>
            {t("examples.questionnaire.chooseAPlan")}
          </QuestionnaireTitle>
          <QuestionnaireDescription>
            {t("examples.questionnaire.enterpriseAvailableAccount")}
          </QuestionnaireDescription>
          <QuestionnaireChoices>
            <QuestionnaireChoice value="plus">
              <span className="font-medium">
                {t("examples.radioGroup.plus")}
              </span>
              <QuestionnaireChoiceDescription>
                {t("examples.questionnaire.individualsSmallTeams")}
              </QuestionnaireChoiceDescription>
            </QuestionnaireChoice>
            <QuestionnaireChoice value="pro">
              <span className="font-medium">
                {t("examples.radioGroup.pro")}
              </span>
              <QuestionnaireChoiceDescription>
                {t("examples.questionnaire.forGrowingBusinesses")}
              </QuestionnaireChoiceDescription>
            </QuestionnaireChoice>
            <QuestionnaireChoice value="enterprise" disabled>
              <span className="font-medium">
                {t("examples.radioGroup.enterprise")}
              </span>
              <QuestionnaireChoiceDescription>
                {t("examples.questionnaire.largeTeamsEnterprises")}
              </QuestionnaireChoiceDescription>
            </QuestionnaireChoice>
          </QuestionnaireChoices>
          <QuestionnaireError>
            {t("examples.questionnaire.chooseAnswerContinue")}
          </QuestionnaireError>
        </QuestionnaireItem>
        <QuestionnaireNavigation />
      </Questionnaire>
    </Example>
  )
}

function QuestionnaireNoDescription() {
  const { t, submitQuestionnaire } = useQuestionnaireForm()

  return (
    <Example
      title={t("examples.questionnaire.noDescription")}
      containerClassName="md:col-span-2"
    >
      <Questionnaire
        className="mx-auto max-w-lg"
        defaultItem="task"
        items={taskItems}
        shortcuts="letters"
        onSubmit={submitQuestionnaire}
      >
        <LocalizedQuestionnaireProgress />
        <QuestionnaireItem name="task" required>
          <QuestionnaireTitle>
            {t("examples.questionnaire.agentDoNext")}
          </QuestionnaireTitle>
          <QuestionnaireChoices>
            <QuestionnaireChoice value="inspect">
              {t("examples.questionnaire.inspectTheCodebase")}
            </QuestionnaireChoice>
            <QuestionnaireChoice value="implement">
              {t("examples.questionnaire.implementTheChange")}
            </QuestionnaireChoice>
            <QuestionnaireChoice value="review">
              {t("examples.questionnaire.reviewTheResult")}
            </QuestionnaireChoice>
          </QuestionnaireChoices>
          <QuestionnaireError>
            {t("examples.questionnaire.chooseAnswerContinue")}
          </QuestionnaireError>
        </QuestionnaireItem>
        <QuestionnaireNavigation />
      </Questionnaire>
    </Example>
  )
}

function QuestionnaireStandalone() {
  const { t, submitQuestionnaire } = useQuestionnaireForm()

  return (
    <Example
      title={t("examples.questionnaire.standalone")}
      containerClassName="md:col-span-2"
    >
      <Questionnaire
        className="mx-auto max-w-lg"
        defaultItem="direction"
        items={questionnaireItems}
        shortcuts="letters"
        onSubmit={submitQuestionnaire}
      >
        <LocalizedQuestionnaireProgress />
        <QuestionnaireQuestions />
        <QuestionnaireNavigation />
      </Questionnaire>
    </Example>
  )
}

function QuestionnaireCard() {
  const { t, submitQuestionnaire } = useQuestionnaireForm()

  return (
    <Example
      title={t("examples.questionnaire.card")}
      containerClassName="md:col-span-2"
    >
      <Questionnaire
        defaultItem="direction"
        items={questionnaireItems}
        shortcuts="numbers"
        onSubmit={submitQuestionnaire}
      >
        <QuestionnaireCardQuestions />
      </Questionnaire>
    </Example>
  )
}

function QuestionnaireDialog() {
  const copyText = useCopy()
  const { t, submitQuestionnaire } = useQuestionnaireForm()

  return (
    <Example
      title={t("homeCards.dialog")}
      className="items-center justify-center"
      containerClassName="md:col-span-2"
    >
      <Dialog>
        <DialogTrigger asChild>
          <Button variant="outline">
            {t("examples.questionnaire.openQuestionnaire")}
          </Button>
        </DialogTrigger>
        <DialogContent>
          <Questionnaire
            defaultItem="direction"
            items={questionnaireItems}
            onSubmit={submitQuestionnaire}
          >
            <DialogHeader>
              <DialogTitle className="sr-only">
                {t("examples.questionnaire.planAnAgentInterface")}
              </DialogTitle>
              <DialogDescription className="sr-only">
                {t("examples.questionnaire.answerThreeQuestionsShape")}
              </DialogDescription>
              <QuestionnaireProgress
                className="font-semibold tracking-widest text-foreground uppercase"
                render={(props, state) => {
                  const label = fillMessage(
                    copyText("Question {current} of {total}"),
                    {
                      current: String(state.current),
                      total: String(state.total),
                    }
                  )
                  const progressLabel = copyText("Questionnaire progress")

                  return (
                    <span
                      {...props}
                      aria-label={progressLabel}
                      aria-valuetext={label}
                    >
                      {label}
                    </span>
                  )
                }}
              />
            </DialogHeader>
            <QuestionnaireQuestions />
            <DialogFooter>
              <QuestionnaireNavigation />
            </DialogFooter>
          </Questionnaire>
        </DialogContent>
      </Dialog>
    </Example>
  )
}

function QuestionnaireCardQuestions() {
  const { t } = useTranslations()
  const directionTitleId = React.useId()
  const signalsTitleId = React.useId()
  const timingTitleId = React.useId()

  return (
    <>
      <QuestionnaireItem
        aria-labelledby={directionTitleId}
        name="direction"
        required
      >
        <Card className="mx-auto w-full max-w-lg">
          <CardHeader>
            <QuestionnaireTitle id={directionTitleId} render={<CardTitle />}>
              {t("examples.questionnaire.prototypeNext")}
            </QuestionnaireTitle>
            <QuestionnaireDescription render={<CardDescription />}>
              {t("examples.questionnaire.chooseOneDirectionWrite")}
            </QuestionnaireDescription>
            <CardAction>
              <LocalizedQuestionnaireProgress />
            </CardAction>
          </CardHeader>
          <CardContent>
            <QuestionnaireChoices>
              <QuestionnaireChoice value="delegation">
                <span className="font-medium">
                  {t("examples.questionnaire.subAgentDelegation")}
                </span>
                <QuestionnaireChoiceDescription>
                  {t("examples.questionnaire.showWhenWorkDelegated")}
                </QuestionnaireChoiceDescription>
              </QuestionnaireChoice>
              <QuestionnaireChoice value="questions">
                <span className="font-medium">
                  {t("examples.questionnaire.questionPrompts")}
                </span>
                <QuestionnaireChoiceDescription>
                  {t("examples.questionnaire.showChoicesWhileAgent")}
                </QuestionnaireChoiceDescription>
              </QuestionnaireChoice>
              <QuestionnaireChoice value="both">
                <span className="font-medium">
                  {t("examples.questionnaire.bothTogether")}
                </span>
                <QuestionnaireChoiceDescription>
                  {t("examples.questionnaire.exploreOneUnifiedInteraction")}
                </QuestionnaireChoiceDescription>
              </QuestionnaireChoice>
              <QuestionnaireInput
                aria-label={t("examples.questionnaire.anotherDirection")}
                placeholder={t("examples.questionnaire.typeAnotherDirection")}
              />
            </QuestionnaireChoices>
            <QuestionnaireError>
              {t("examples.questionnaire.chooseAnswerContinue")}
            </QuestionnaireError>
          </CardContent>
          <CardFooter>
            <QuestionnaireNavigation />
          </CardFooter>
        </Card>
      </QuestionnaireItem>
      <QuestionnaireItem
        aria-labelledby={signalsTitleId}
        name="signals"
        multiple
      >
        <Card className="mx-auto w-full max-w-lg">
          <CardHeader>
            <QuestionnaireTitle id={signalsTitleId} render={<CardTitle />}>
              {t("examples.questionnaire.everyProgressUpdateInclude")}
            </QuestionnaireTitle>
            <QuestionnaireDescription render={<CardDescription />}>
              {t("examples.questionnaire.selectAllApplySkip")}
            </QuestionnaireDescription>
            <CardAction>
              <LocalizedQuestionnaireProgress />
            </CardAction>
          </CardHeader>
          <CardContent>
            <QuestionnaireChoices>
              <QuestionnaireChoice value="progress">
                {t("examples.shared.progress")}
              </QuestionnaireChoice>
              <QuestionnaireChoice value="decisions">
                {t("examples.questionnaire.decisions")}
              </QuestionnaireChoice>
              <QuestionnaireChoice value="risks">
                {t("examples.questionnaire.risks")}
              </QuestionnaireChoice>
            </QuestionnaireChoices>
            <QuestionnaireError>
              {t("examples.questionnaire.chooseAnswerSkipQuestion")}
            </QuestionnaireError>
          </CardContent>
          <CardFooter>
            <QuestionnaireNavigation />
          </CardFooter>
        </Card>
      </QuestionnaireItem>
      <QuestionnaireItem aria-labelledby={timingTitleId} name="timing" required>
        <Card className="mx-auto w-full max-w-lg">
          <CardHeader>
            <QuestionnaireTitle id={timingTitleId} render={<CardTitle />}>
              {t("examples.questionnaire.thisBeRevisited")}
            </QuestionnaireTitle>
            <QuestionnaireDescription render={<CardDescription />}>
              {t("examples.questionnaire.chooseWhenShouldRevisited")}
            </QuestionnaireDescription>
            <CardAction>
              <LocalizedQuestionnaireProgress />
            </CardAction>
          </CardHeader>
          <CardContent>
            <QuestionnaireChoices>
              <QuestionnaireChoice value="week">
                {t("examples.questionnaire.thisWeek")}
              </QuestionnaireChoice>
              <QuestionnaireChoice value="cycle">
                {t("examples.questionnaire.nextCycle")}
              </QuestionnaireChoice>
              <QuestionnaireChoice value="later">
                {t("examples.questionnaire.revisitLater")}
              </QuestionnaireChoice>
            </QuestionnaireChoices>
            <QuestionnaireError>
              {t("examples.questionnaire.chooseAnswerContinue")}
            </QuestionnaireError>
          </CardContent>
          <CardFooter>
            <QuestionnaireNavigation />
          </CardFooter>
        </Card>
      </QuestionnaireItem>
    </>
  )
}

function QuestionnaireQuestions() {
  const { t } = useTranslations()
  return (
    <>
      <QuestionnaireItem name="direction" required>
        <QuestionnaireTitle>
          {t("examples.questionnaire.prototypeNext")}
        </QuestionnaireTitle>
        <QuestionnaireDescription>
          {t("examples.questionnaire.chooseOneDirectionWrite")}
        </QuestionnaireDescription>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="delegation">
            <span className="font-medium">
              {t("examples.questionnaire.subAgentDelegation")}
            </span>
            <QuestionnaireChoiceDescription>
              {t("examples.questionnaire.showWhenWorkDelegated")}
            </QuestionnaireChoiceDescription>
          </QuestionnaireChoice>
          <QuestionnaireChoice value="questions">
            <span className="font-medium">
              {t("examples.questionnaire.questionPrompts")}
            </span>
            <QuestionnaireChoiceDescription>
              {t("examples.questionnaire.showChoicesWhileAgent")}
            </QuestionnaireChoiceDescription>
          </QuestionnaireChoice>
          <QuestionnaireChoice value="both">
            <span className="font-medium">
              {t("examples.questionnaire.bothTogether")}
            </span>
            <QuestionnaireChoiceDescription>
              {t("examples.questionnaire.exploreOneUnifiedInteraction")}
            </QuestionnaireChoiceDescription>
          </QuestionnaireChoice>
          <QuestionnaireInput
            aria-label={t("examples.questionnaire.anotherDirection")}
            placeholder={t("examples.questionnaire.typeAnotherDirection")}
          />
        </QuestionnaireChoices>
        <QuestionnaireError>
          {t("examples.questionnaire.chooseAnswerContinue")}
        </QuestionnaireError>
      </QuestionnaireItem>
      <QuestionnaireItem name="signals" multiple>
        <QuestionnaireTitle>
          {t("examples.questionnaire.everyProgressUpdateInclude")}
        </QuestionnaireTitle>
        <QuestionnaireDescription>
          {t("examples.questionnaire.selectAllApplySkip")}
        </QuestionnaireDescription>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="progress">
            {t("examples.shared.progress")}
          </QuestionnaireChoice>
          <QuestionnaireChoice value="decisions">
            {t("examples.questionnaire.decisions")}
          </QuestionnaireChoice>
          <QuestionnaireChoice value="risks">
            {t("examples.questionnaire.risks")}
          </QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError>
          {t("examples.questionnaire.chooseAnswerSkipQuestion")}
        </QuestionnaireError>
      </QuestionnaireItem>
      <QuestionnaireItem name="timing" required>
        <QuestionnaireTitle>
          {t("examples.questionnaire.thisBeRevisited")}
        </QuestionnaireTitle>
        <QuestionnaireDescription>
          {t("examples.questionnaire.chooseWhenShouldRevisited")}
        </QuestionnaireDescription>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="week">
            {t("examples.questionnaire.thisWeek")}
          </QuestionnaireChoice>
          <QuestionnaireChoice value="cycle">
            {t("examples.questionnaire.nextCycle")}
          </QuestionnaireChoice>
          <QuestionnaireChoice value="later">
            {t("examples.questionnaire.revisitLater")}
          </QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError>
          {t("examples.questionnaire.chooseAnswerContinue")}
        </QuestionnaireError>
      </QuestionnaireItem>
    </>
  )
}

function QuestionnaireNavigation() {
  const { t } = useTranslations()
  return (
    <QuestionnaireActions className="w-full">
      <QuestionnairePrevious>{t("examples.previous")}</QuestionnairePrevious>
      <QuestionnaireSkip>{t("examples.questionnaire.skip")}</QuestionnaireSkip>
      <QuestionnaireNext>{t("examples.next")}</QuestionnaireNext>
      <QuestionnaireSubmit>
        {t("examples.questionnaire.saveAnswers")}
      </QuestionnaireSubmit>
    </QuestionnaireActions>
  )
}
