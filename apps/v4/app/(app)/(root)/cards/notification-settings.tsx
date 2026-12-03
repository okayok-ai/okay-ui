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
import { Checkbox } from "@/styles/base-rhea/ui/checkbox"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/styles/base-rhea/ui/field"

const NOTIFICATIONS = [
  {
    id: "transactions",
    labelKey: "homeCards.transactionAlerts",
    descriptionKey: "homeCards.transactionAlertsDescription",
    defaultChecked: true,
  },
  {
    id: "security",
    labelKey: "homeCards.securityAlerts",
    descriptionKey: "homeCards.securityAlertsDescription",
    defaultChecked: true,
  },
  {
    id: "goals",
    labelKey: "homeCards.goalMilestones",
    descriptionKey: "homeCards.goalMilestonesDescription",
    defaultChecked: false,
  },
  {
    id: "market",
    labelKey: "homeCards.marketUpdates",
    descriptionKey: "homeCards.marketUpdatesDescription",
    defaultChecked: false,
  },
]

export function NotificationSettings() {
  const { t } = useTranslations()
  return (
    <Card>
      <CardHeader>
        <CardTitle>{t("examples.notifications")}</CardTitle>
<CardDescription>
          {t("homeCards.notificationsDescription")}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <FieldGroup>
          {NOTIFICATIONS.map((n) => (
            <Field key={n.id} orientation="horizontal">
              <Checkbox
                id={`notify-${n.id}`}
                defaultChecked={n.defaultChecked}
              />
              <FieldContent>
                <FieldLabel htmlFor={`notify-${n.id}`}>{t(n.labelKey)}</FieldLabel>
                <FieldDescription>{t(n.descriptionKey)}</FieldDescription>
              </FieldContent>
            </Field>
          ))}
        </FieldGroup>
      </CardContent>
      <CardFooter>
        <Button className="w-full">{t("homeCards.savePreferences")}</Button>
      </CardFooter>
    </Card>
  )
}
