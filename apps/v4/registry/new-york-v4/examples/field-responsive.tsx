"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Button } from "@/registry/new-york-v4/ui/button"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
} from "@/registry/new-york-v4/ui/field"
import { Input } from "@/registry/new-york-v4/ui/input"
import { Textarea } from "@/registry/new-york-v4/ui/textarea"

export default function FieldResponsive() {
  const { t } = useTranslations()

  return (
    <div className="w-full max-w-4xl">
      <form>
        <FieldSet>
          <FieldLegend>{t("examples.profile")}</FieldLegend>
          <FieldDescription>
            {t("examples.field.fillProfileInformation")}
          </FieldDescription>
          <FieldSeparator />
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
            <FieldSeparator />
            <Field orientation="responsive">
              <FieldContent>
                <FieldLabel htmlFor="lastName">
                  {t("examples.message")}
                </FieldLabel>
                <FieldDescription>
                  {t("visitor.youCanWriteYourMessageHere")}
                </FieldDescription>
              </FieldContent>
              <Textarea
                id="message"
                placeholder={t("examples.field.messagePlaceholder")}
                required
                className="min-h-[100px] resize-none sm:min-w-[300px]"
              />
            </Field>
            <FieldSeparator />
            <Field orientation="responsive">
              <Button type="submit">{t("examples.submit")}</Button>
              <Button type="button" variant="outline">
                {t("common.cancel")}
              </Button>
            </Field>
          </FieldGroup>
        </FieldSet>
      </form>
    </div>
  )
}
