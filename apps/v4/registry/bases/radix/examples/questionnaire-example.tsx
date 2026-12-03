"use client"

import * as React from "react"
import { toast } from "sonner"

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
  delegation: "examples.p556f20cb",
  questions: "examples.p4c144fe0",
  both: "examples.p1f60d73f",
  progress: "examples.p1b90271d",
  decisions: "examples.paf2f32cc",
  risks: "examples.p92ddd0d2",
  week: "examples.p7b72883e",
  cycle: "examples.p18c1c3d5",
  later: "examples.pbdc966c2",
  inspect: "examples.p9a5803cc",
  implement: "examples.p3a27e9bb",
  review: "examples.pffbe01c8",
}

/** 选项值换成当前语言。空值用「无」，不认识的值保持原文。 */
function answerLabel(
  translate: (messageKey: string, fallback?: string) => string,
  value: FormDataEntryValue | null
) {
  if (typeof value !== "string") {
    return translate("examples.p6eef6648")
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

    toast(t("examples.pa0ec0606"), {
      description: t("examples.pa1497e67")
        .replace("{direction}", answerLabel(t, formData.get("direction")))
        .replace(
          "{signals}",
          signals.length > 0 ? signals.join(separator) : t("examples.p6eef6648")
        )
        .replace("{timing}", answerLabel(t, formData.get("timing"))),
    })
  }

  return { submitQuestionnaire, t }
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
          <QuestionnaireTitle>{t("examples.p4550f684")}</QuestionnaireTitle>
          <QuestionnaireDescription>
            {t("examples.pd320eb71")}
          </QuestionnaireDescription>
          <QuestionnaireChoices>
            <QuestionnaireChoice value="plus">
              <span className="font-medium">Plus</span>
              <QuestionnaireChoiceDescription>
                {t("examples.pa646239c")}
              </QuestionnaireChoiceDescription>
            </QuestionnaireChoice>
            <QuestionnaireChoice value="pro">
              <span className="font-medium">Pro</span>
              <QuestionnaireChoiceDescription>
                {t("examples.ped1a507c")}
              </QuestionnaireChoiceDescription>
            </QuestionnaireChoice>
            <QuestionnaireChoice value="enterprise" disabled>
              <span className="font-medium">Enterprise</span>
              <QuestionnaireChoiceDescription>
                {t("examples.p6d9b5ccb")}
              </QuestionnaireChoiceDescription>
            </QuestionnaireChoice>
          </QuestionnaireChoices>
          <QuestionnaireError>{t("examples.p4f41b389")}</QuestionnaireError>
        </QuestionnaireItem>
        <QuestionnaireNavigation />
      </Questionnaire>
    </Example>
  )
}

function QuestionnaireNoDescription() {
  const { t, submitQuestionnaire } = useQuestionnaireForm()

  return (
    <Example title={t("examples.pf354c94f")} containerClassName="md:col-span-2">
      <Questionnaire
        className="mx-auto max-w-lg"
        defaultItem="task"
        items={taskItems}
        shortcuts="letters"
        onSubmit={submitQuestionnaire}
      >
        <QuestionnaireProgress />
        <QuestionnaireItem name="task" required>
          <QuestionnaireTitle>{t("examples.pf7c4e8d2")}</QuestionnaireTitle>
          <QuestionnaireChoices>
            <QuestionnaireChoice value="inspect">
              {t("examples.p9a5803cc")}
            </QuestionnaireChoice>
            <QuestionnaireChoice value="implement">
              {t("examples.p3a27e9bb")}
            </QuestionnaireChoice>
            <QuestionnaireChoice value="review">
              {t("examples.pffbe01c8")}
            </QuestionnaireChoice>
          </QuestionnaireChoices>
          <QuestionnaireError>{t("examples.p4f41b389")}</QuestionnaireError>
        </QuestionnaireItem>
        <QuestionnaireNavigation />
      </Questionnaire>
    </Example>
  )
}

function QuestionnaireStandalone() {
  const { t, submitQuestionnaire } = useQuestionnaireForm()

  return (
    <Example title={t("examples.p1d10323c")} containerClassName="md:col-span-2">
      <Questionnaire
        className="mx-auto max-w-lg"
        defaultItem="direction"
        items={questionnaireItems}
        shortcuts="letters"
        onSubmit={submitQuestionnaire}
      >
        <QuestionnaireProgress />
        <QuestionnaireQuestions />
        <QuestionnaireNavigation />
      </Questionnaire>
    </Example>
  )
}

function QuestionnaireCard() {
  const { t, submitQuestionnaire } = useQuestionnaireForm()

  return (
    <Example title={t("examples.p4d4ce73b")} containerClassName="md:col-span-2">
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
      title={t("ui.pa31bda55")}
      className="items-center justify-center"
      containerClassName="md:col-span-2"
    >
      <Dialog>
        <DialogTrigger asChild>
          <Button variant="outline">{t("examples.pb0f132cb")}</Button>
        </DialogTrigger>
        <DialogContent>
          <Questionnaire
            defaultItem="direction"
            items={questionnaireItems}
            onSubmit={submitQuestionnaire}
          >
            <DialogHeader>
              <DialogTitle className="sr-only">
                {t("examples.p3e7e8787")}
              </DialogTitle>
              <DialogDescription className="sr-only">
                {t("examples.p9f19ade4")}
              </DialogDescription>
              <QuestionnaireProgress
                className="font-semibold tracking-widest text-foreground uppercase"
                render={(props, state) => {
                  const label = copyText("Question {current} of {total}")
                    .replace("{current}", String(state.current))
                    .replace("{total}", String(state.total))

                  return (
                    <span {...props} aria-valuetext={label}>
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
              {t("examples.pebfc0a32")}
            </QuestionnaireTitle>
            <QuestionnaireDescription render={<CardDescription />}>
              {t("examples.pf2e4af45")}
            </QuestionnaireDescription>
            <CardAction>
              <QuestionnaireProgress />
            </CardAction>
          </CardHeader>
          <CardContent>
            <QuestionnaireChoices>
              <QuestionnaireChoice value="delegation">
                <span className="font-medium">{t("examples.p556f20cb")}</span>
                <QuestionnaireChoiceDescription>
                  {t("examples.p3cfc663d")}
                </QuestionnaireChoiceDescription>
              </QuestionnaireChoice>
              <QuestionnaireChoice value="questions">
                <span className="font-medium">{t("examples.p4c144fe0")}</span>
                <QuestionnaireChoiceDescription>
                  {t("examples.p923e1fa7")}
                </QuestionnaireChoiceDescription>
              </QuestionnaireChoice>
              <QuestionnaireChoice value="both">
                <span className="font-medium">{t("examples.p1f60d73f")}</span>
                <QuestionnaireChoiceDescription>
                  {t("examples.p4e3e07af")}
                </QuestionnaireChoiceDescription>
              </QuestionnaireChoice>
              <QuestionnaireInput
                aria-label={t("examples.pddc6257e")}
                placeholder={t("examples.p4743f180")}
              />
            </QuestionnaireChoices>
            <QuestionnaireError>{t("examples.p4f41b389")}</QuestionnaireError>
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
              {t("examples.pe554c177")}
            </QuestionnaireTitle>
            <QuestionnaireDescription render={<CardDescription />}>
              {t("examples.p6128b221")}
            </QuestionnaireDescription>
            <CardAction>
              <QuestionnaireProgress />
            </CardAction>
          </CardHeader>
          <CardContent>
            <QuestionnaireChoices>
              <QuestionnaireChoice value="progress">
                {t("examples.p1b90271d")}
              </QuestionnaireChoice>
              <QuestionnaireChoice value="decisions">
                {t("examples.paf2f32cc")}
              </QuestionnaireChoice>
              <QuestionnaireChoice value="risks">
                {t("examples.p92ddd0d2")}
              </QuestionnaireChoice>
            </QuestionnaireChoices>
            <QuestionnaireError>{t("examples.p8d57f289")}</QuestionnaireError>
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
              {t("examples.pafcd1140")}
            </QuestionnaireTitle>
            <QuestionnaireDescription render={<CardDescription />}>
              {t("examples.p4709c75e")}
            </QuestionnaireDescription>
            <CardAction>
              <QuestionnaireProgress />
            </CardAction>
          </CardHeader>
          <CardContent>
            <QuestionnaireChoices>
              <QuestionnaireChoice value="week">
                {t("examples.p7b72883e")}
              </QuestionnaireChoice>
              <QuestionnaireChoice value="cycle">
                {t("examples.p18c1c3d5")}
              </QuestionnaireChoice>
              <QuestionnaireChoice value="later">
                {t("examples.pbdc966c2")}
              </QuestionnaireChoice>
            </QuestionnaireChoices>
            <QuestionnaireError>{t("examples.p4f41b389")}</QuestionnaireError>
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
        <QuestionnaireTitle>{t("examples.pebfc0a32")}</QuestionnaireTitle>
        <QuestionnaireDescription>
          {t("examples.pf2e4af45")}
        </QuestionnaireDescription>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="delegation">
            <span className="font-medium">{t("examples.p556f20cb")}</span>
            <QuestionnaireChoiceDescription>
              {t("examples.p3cfc663d")}
            </QuestionnaireChoiceDescription>
          </QuestionnaireChoice>
          <QuestionnaireChoice value="questions">
            <span className="font-medium">{t("examples.p4c144fe0")}</span>
            <QuestionnaireChoiceDescription>
              {t("examples.p923e1fa7")}
            </QuestionnaireChoiceDescription>
          </QuestionnaireChoice>
          <QuestionnaireChoice value="both">
            <span className="font-medium">{t("examples.p1f60d73f")}</span>
            <QuestionnaireChoiceDescription>
              {t("examples.p4e3e07af")}
            </QuestionnaireChoiceDescription>
          </QuestionnaireChoice>
          <QuestionnaireInput
            aria-label={t("examples.pddc6257e")}
            placeholder={t("examples.p4743f180")}
          />
        </QuestionnaireChoices>
        <QuestionnaireError>{t("examples.p4f41b389")}</QuestionnaireError>
      </QuestionnaireItem>
      <QuestionnaireItem name="signals" multiple>
        <QuestionnaireTitle>{t("examples.pe554c177")}</QuestionnaireTitle>
        <QuestionnaireDescription>
          {t("examples.p6128b221")}
        </QuestionnaireDescription>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="progress">
            {t("examples.p1b90271d")}
          </QuestionnaireChoice>
          <QuestionnaireChoice value="decisions">
            {t("examples.paf2f32cc")}
          </QuestionnaireChoice>
          <QuestionnaireChoice value="risks">
            {t("examples.p92ddd0d2")}
          </QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError>{t("examples.p8d57f289")}</QuestionnaireError>
      </QuestionnaireItem>
      <QuestionnaireItem name="timing" required>
        <QuestionnaireTitle>{t("examples.pafcd1140")}</QuestionnaireTitle>
        <QuestionnaireDescription>
          {t("examples.p4709c75e")}
        </QuestionnaireDescription>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="week">
            {t("examples.p7b72883e")}
          </QuestionnaireChoice>
          <QuestionnaireChoice value="cycle">
            {t("examples.p18c1c3d5")}
          </QuestionnaireChoice>
          <QuestionnaireChoice value="later">
            {t("examples.pbdc966c2")}
          </QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError>{t("examples.p4f41b389")}</QuestionnaireError>
      </QuestionnaireItem>
    </>
  )
}

function QuestionnaireNavigation() {
  const { t } = useTranslations()
  return (
    <QuestionnaireActions className="w-full">
      <QuestionnairePrevious>{t("examples.previous")}</QuestionnairePrevious>
      <QuestionnaireSkip>{t("examples.p3da47453")}</QuestionnaireSkip>
      <QuestionnaireNext>{t("examples.next")}</QuestionnaireNext>
      <QuestionnaireSubmit>{t("examples.p49ff4717")}</QuestionnaireSubmit>
    </QuestionnaireActions>
  )
}
