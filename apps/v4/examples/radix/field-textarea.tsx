"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldSet,
} from "@/styles/radix-nova/ui/field"
import { Textarea } from "@/styles/radix-nova/ui/textarea"

export default function FieldTextarea() {
  const { t } = useTranslations()
  return (
    <FieldSet className="w-full max-w-xs">
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="feedback">{t("examples.field.feedback")}</FieldLabel>
          <Textarea
            id="feedback"
            placeholder={t("examples.field.feedbackHelpsUsImprove")}
            rows={4}
          />
          <FieldDescription>
            {t("visitor.shareYourThoughtsAboutOurService")}
          </FieldDescription>
        </Field>
      </FieldGroup>
    </FieldSet>
  )
}
