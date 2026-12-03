"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldSet,
} from "@/styles/radix-nova/ui/field"
import { Input } from "@/styles/radix-nova/ui/input"

export default function FieldInput() {
  const { t } = useTranslations()

  return (
    <FieldSet className="w-full max-w-xs">
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="username">{t("examples.username")}</FieldLabel>
          <Input id="username" type="text" placeholder="Max Leiter" />
          <FieldDescription>
            {t("visitor.chooseAUniqueUsernameForYour")}
          </FieldDescription>
        </Field>
        <Field>
          <FieldLabel htmlFor="password">{t("examples.password")}</FieldLabel>
          <FieldDescription>
            {t("ui.signup.mustLeast8Characters")}
          </FieldDescription>
          <Input id="password" type="password" placeholder="••••••••" />
        </Field>
      </FieldGroup>
    </FieldSet>
  )
}
