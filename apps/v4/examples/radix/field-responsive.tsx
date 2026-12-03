"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Button } from "@/styles/radix-nova/ui/button"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/styles/radix-nova/ui/field"
import { Input } from "@/styles/radix-nova/ui/input"

export function FieldResponsive() {
  const { t } = useTranslations()

  return (
    <div className="w-full max-w-lg">
      <form>
        <FieldSet>
          <FieldLegend>{t("examples.profile")}</FieldLegend>
          <FieldDescription>{t("examples.field.fillProfileInformation")}</FieldDescription>
          <FieldGroup>
            <Field orientation="responsive">
              <FieldContent>
                <FieldLabel htmlFor="name">{t("examples.name")}</FieldLabel>
                <FieldDescription>
                  {t("visitor.provideYourFullNameForIdentification")}
                </FieldDescription>
              </FieldContent>
              <Input id="name" placeholder="Evil Rabbit" required />
            </Field>
            <Field orientation="responsive">
              <Button type="submit">{t("examples.submit")}</Button>
              <Button type="button" variant="outline">
                {t("common.cancel")}</Button>
            </Field>
          </FieldGroup>
        </FieldSet>
      </form>
    </div>
  )
}
