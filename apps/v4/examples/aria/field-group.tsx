"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Checkbox } from "@/styles/aria-nova/ui/checkbox"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
  FieldSet,
} from "@/styles/aria-nova/ui/field"

export default function FieldGroupExample() {
  const { t } = useTranslations()
  return (
    <FieldGroup className="w-full max-w-xs">
      <FieldSet>
        <FieldLabel>{t("examples.field.responses")}</FieldLabel>
        <FieldDescription>
          {t("visitor.getNotifiedWhenChatgptRespondsTo")}
        </FieldDescription>
        <FieldGroup data-slot="checkbox-group">
          <Field orientation="horizontal">
            <Checkbox id="push" defaultSelected isDisabled />
            <FieldLabel htmlFor="push" className="font-normal">
              {t("visitor.pushNotifications")}
            </FieldLabel>
          </Field>
        </FieldGroup>
      </FieldSet>
      <FieldSeparator />
      <FieldSet>
        <FieldLabel>{t("pages.tasks")}</FieldLabel>
        <FieldDescription>
          Get notified when tasks you&apos;ve created have updates.{" "}
          <a href="#">{t("examples.field.manageTasks")}</a>
        </FieldDescription>
        <FieldGroup data-slot="checkbox-group">
          <Field orientation="horizontal">
            <Checkbox id="push-tasks" />
            <FieldLabel htmlFor="push-tasks" className="font-normal">
              {t("visitor.pushNotifications")}
            </FieldLabel>
          </Field>
          <Field orientation="horizontal">
            <Checkbox id="email-tasks" />
            <FieldLabel htmlFor="email-tasks" className="font-normal">
              {t("visitor.emailNotifications")}
            </FieldLabel>
          </Field>
        </FieldGroup>
      </FieldSet>
    </FieldGroup>
  )
}
