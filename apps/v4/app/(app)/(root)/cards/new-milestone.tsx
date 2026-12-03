"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Button } from "@/styles/base-rhea/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/styles/base-rhea/ui/card"
import { Field, FieldGroup, FieldLabel } from "@/styles/base-rhea/ui/field"
import { Input } from "@/styles/base-rhea/ui/input"

export function NewMilestone() {
  const { t } = useTranslations()
  return (
    <Card>
      <CardHeader>
        <CardTitle>{t("homeCards.newMilestone")}</CardTitle>
<CardDescription>
          {t("homeCards.newMilestoneDescription")}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="goal-name">{t("homeCards.goalName")}</FieldLabel>
            <Input
              id="goal-name"
              placeholder={t("homeCards.goalPlaceholder")}
            />
          </Field>
          <div className="grid grid-cols-2 gap-3">
            <Field>
              <FieldLabel htmlFor="target-amount">{t("homeCards.targetAmount")}</FieldLabel>
              <Input id="target-amount" defaultValue="$15,000" />
            </Field>
            <Field>
              <FieldLabel htmlFor="target-date">{t("homeCards.targetDate")}</FieldLabel>
              <Input id="target-date" defaultValue="Dec 2025" />
            </Field>
          </div>
        </FieldGroup>
      </CardContent>
      <CardFooter className="flex-col gap-2">
        <Button className="w-full">{t("homeCards.createGoal")}</Button>
        <Button variant="outline" className="w-full">
          {t("examples.cancel")}
        </Button>
      </CardFooter>
    </Card>
  )
}
